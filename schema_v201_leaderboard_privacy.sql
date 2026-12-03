-- =====================================================================
-- v201：關閉「不上排行榜」使用者被認出來的路（2026-11-18 自我資安檢查）
--
-- 問題（用公開的 anon key 實測）：
--   1. leaderboard_monthly / leaderboard_weekly / contribution_leaderboard_monthly /
--      contribution_leaderboard_weekly 把暱稱換成「匿名使用者xxxx」，但 user_id 欄位
--      照樣是真的 id。拿這個 id 去查公開的 profiles_public，就能拿回真正的暱稱——
--      等於沒關掉。實測 225 位關閉排行榜的使用者中，有人可以這樣被對回去。
--   2. my_savings（每人一列：省下多少、第一次／最後一次使用日期、用過幾個品牌）
--      是 security_invoker 的 view，底下 usage_reports 公開可讀，所以任何人都能讀
--      「所有人」的累計資料，包含關閉排行榜的人。前端只會讀自己那一列。
--
-- 改法：
--   - 四個排行榜 view：user_id 只在「本人有開排行榜」「就是呼叫者自己」或「呼叫者是管理員」（v48 查 email 要用）時給，
--     其他一律 null。前端用 user_id 做的事只有算「上期名次變化」，匿名列沒有
--     名次變化箭頭而已，不會壞。
--   - my_savings：只回呼叫者自己那一列（where user_id = auth.uid()）。
--     v124 的 my_dashboard() 本來就只拿自己那列，不受影響。
--
-- 沒改的（列為已知風險，見申請書附件的自我檢查報告）：
--   - 優惠頁的回報清單仍公開顯示暱稱與使用日期（產品設計：回報＝公開心得）。
--
-- security_invoker 維持原本的設定：leaderboard_* 是 true，contribution_* 是 false（v67）。
-- create or replace view 會保留既有的 grant。可重複執行。
-- =====================================================================

create or replace view public.leaderboard_monthly
with (security_invoker = true) as
select
  case when p.show_on_leaderboard or p.id = (select auth.uid()) or (select public.is_admin()) then p.id end as user_id,
  case when p.show_on_leaderboard then p.display_name
       else '匿名使用者' || substr(p.id::text, 1, 4) end as display_name,
  case when p.show_on_leaderboard then p.avatar_url else null end as avatar_url,
  to_char(r.used_on, 'YYYY-MM')     as ym,
  sum(coalesce(r.saved_twd, 0))::int as saved_total,
  count(*)::int                     as success_count,
  count(distinct o.brand)::int      as brands_used,
  array_agg(distinct o.brand)       as brands
from public.usage_reports r
join public.profiles_public p on p.id = r.user_id
join public.offers   o on o.id = r.offer_id
where r.result = 'success' and p.is_banned = false
group by p.id, p.display_name, p.avatar_url, p.show_on_leaderboard, to_char(r.used_on, 'YYYY-MM');

create or replace view public.leaderboard_weekly
with (security_invoker = true) as
select
  case when p.show_on_leaderboard or p.id = (select auth.uid()) or (select public.is_admin()) then p.id end as user_id,
  case when p.show_on_leaderboard then p.display_name
       else '匿名使用者' || substr(p.id::text, 1, 4) end as display_name,
  case when p.show_on_leaderboard then p.avatar_url else null end as avatar_url,
  to_char(r.used_on, 'IYYY-"W"IW')          as iso_week,
  sum(coalesce(r.saved_twd, 0))::int        as saved_total,
  count(*)::int                             as success_count,
  count(distinct o.brand)::int              as brands_used,
  array_agg(distinct o.brand)               as brands
from public.usage_reports r
join public.profiles_public p on p.id = r.user_id
join public.offers   o on o.id = r.offer_id
where r.result = 'success' and p.is_banned = false
group by p.id, p.display_name, p.avatar_url, p.show_on_leaderboard, to_char(r.used_on, 'IYYY-"W"IW');

create or replace view public.contribution_leaderboard_monthly as
with sub as (
  select submitted_by as user_id, to_char(reviewed_at,'YYYY-MM') as ym, count(*)::int as submitted_count
  from public.offers
  where status = 'approved' and submitted_by is not null and reviewed_at is not null
  group by submitted_by, to_char(reviewed_at,'YYYY-MM')
), edt as (
  select proposed_by as user_id, to_char(reviewed_at,'YYYY-MM') as ym, count(*)::int as edit_count
  from public.offer_edits
  where status = 'approved' and proposed_by is not null and reviewed_at is not null
  group by proposed_by, to_char(reviewed_at,'YYYY-MM')
), combo as (
  select user_id, ym from sub
  union
  select user_id, ym from edt
)
select
  case when p.show_on_leaderboard or c.user_id = (select auth.uid()) or (select public.is_admin()) then c.user_id end as user_id,
  case when p.show_on_leaderboard then p.display_name
       else '匿名使用者' || substr(p.id::text, 1, 4) end as display_name,
  case when p.show_on_leaderboard then p.avatar_url else null end as avatar_url,
  c.ym,
  coalesce(sub.submitted_count,0) as submitted_count,
  coalesce(edt.edit_count,0)      as edit_count,
  coalesce(sub.submitted_count,0) + coalesce(edt.edit_count,0) as total_count
from combo c
join public.profiles_public p on p.id = c.user_id
left join sub on sub.user_id = c.user_id and sub.ym = c.ym
left join edt on edt.user_id = c.user_id and edt.ym = c.ym
where p.is_banned = false;

create or replace view public.contribution_leaderboard_weekly as
with sub as (
  select submitted_by as user_id, to_char(reviewed_at,'IYYY-"W"IW') as iso_week, count(*)::int as submitted_count
  from public.offers
  where status = 'approved' and submitted_by is not null and reviewed_at is not null
  group by submitted_by, to_char(reviewed_at,'IYYY-"W"IW')
), edt as (
  select proposed_by as user_id, to_char(reviewed_at,'IYYY-"W"IW') as iso_week, count(*)::int as edit_count
  from public.offer_edits
  where status = 'approved' and proposed_by is not null and reviewed_at is not null
  group by proposed_by, to_char(reviewed_at,'IYYY-"W"IW')
), combo as (
  select user_id, iso_week from sub
  union
  select user_id, iso_week from edt
)
select
  case when p.show_on_leaderboard or c.user_id = (select auth.uid()) or (select public.is_admin()) then c.user_id end as user_id,
  case when p.show_on_leaderboard then p.display_name
       else '匿名使用者' || substr(p.id::text, 1, 4) end as display_name,
  case when p.show_on_leaderboard then p.avatar_url else null end as avatar_url,
  c.iso_week,
  coalesce(sub.submitted_count,0) as submitted_count,
  coalesce(edt.edit_count,0)      as edit_count,
  coalesce(sub.submitted_count,0) + coalesce(edt.edit_count,0) as total_count
from combo c
join public.profiles_public p on p.id = c.user_id
left join sub on sub.user_id = c.user_id and sub.iso_week = c.iso_week
left join edt on edt.user_id = c.user_id and edt.iso_week = c.iso_week
where p.is_banned = false;

-- v67 把這兩個改成 definer（貢獻榜要讀 offer_edits，一般人沒有讀取權限）。維持。
alter view public.contribution_leaderboard_monthly set (security_invoker = false);
alter view public.contribution_leaderboard_weekly  set (security_invoker = false);

create or replace view public.my_savings
with (security_invoker = true) as
select
  r.user_id,
  count(*)                                                  as report_count,
  count(*) filter (where r.result = 'success')              as success_count,
  coalesce(sum(r.saved_twd), 0)                             as saved_total,
  coalesce(sum(r.saved_twd) filter
    (where r.used_on >= date_trunc('year', current_date)), 0) as saved_this_year,
  min(r.used_on)                                            as first_used_on,
  max(r.used_on)                                            as last_used_on,
  count(distinct r.offer_id)                                as brands_used
from public.usage_reports r
where r.user_id = (select auth.uid())
group by r.user_id;

-- 跑完驗證（用 anon key，不登入）：
--   my_savings 應該回 []：
--     curl ".../rest/v1/my_savings?select=user_id&limit=5" -H "apikey: <anon key>"
--   leaderboard_monthly 裡「匿名使用者」那幾列的 user_id 應該是 null：
--     curl ".../rest/v1/leaderboard_monthly?select=user_id,display_name&display_name=like.匿名使用者*&limit=5" -H "apikey: <anon key>"
