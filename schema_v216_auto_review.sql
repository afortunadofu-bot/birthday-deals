-- =====================================================================
-- v216：「自動審核」開關——打開之後，新投稿／修改建議一送進來就照內容規則自動審
--
-- celine：「自動審核是開了之後從此自動打勾」。v211 的「🤖 自動審核」是要管理員按的按鈕；
-- 這一支把同一套規則放進資料庫，投稿送進來的當下就審（管理員不在線上也會跑）。
--
-- 跟 v144「老手的投稿自動通過」（auto_approve）的差別：那個看「人」（已經有 2 筆被核可），
-- 這個看「內容」。兩個可以一起開，任何一個通過就上架。
--
-- 規則（跟前端 v211 的按鈕一樣，刻意保守）：
--   新投稿：店名至少 2 字、優惠內容至少 4 字、有填適用縣市、不像測試或廣告、
--           站上沒有看起來是同一家的（店名去掉空白標點後相同，或至少 4 個字互相包含）、
--           待審佇列裡也沒有同一家
--   修改建議：有改到欄位、沒改店名、沒把原本有填的欄位清空、優惠內容沒被砍掉一半以上、不像測試或廣告
-- 不符合的照舊進待審。被停權的人照舊進待審。
--
-- 自動通過的會出現在審核頁「自動上架的」那一塊（auto_approved／auto_applied），隨時可以退回。
-- 預設關著，要到審核頁「網站顯示設定」打開才會開始審。
-- 要先跑過 v95、v144、v162。可重複執行。
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. 開關（site_settings 有 key 白名單：照現在已經有的 key 重建，再加 auto_review，一個都不會漏）
-- ---------------------------------------------------------------------
do $$
declare ks text;
begin
  select string_agg(quote_literal(k), ',' order by k) into ks
    from (select key as k from public.site_settings union select 'auto_review') x;
  execute 'alter table public.site_settings drop constraint if exists site_settings_key_known';
  execute format('alter table public.site_settings add constraint site_settings_key_known check (key in (%s))', ks);
end $$;

insert into public.site_settings (key, enabled)
values ('auto_review', false)
on conflict (key) do nothing;

-- ---------------------------------------------------------------------
-- 2. 共用的小函式
-- ---------------------------------------------------------------------
-- 店名比對用：小寫、拿掉空白跟標點
create or replace function public.auto_review_norm(t text)
returns text language sql immutable as $$
  select regexp_replace(lower(coalesce(t, '')), '[[:space:][:punct:]・·．。、，,（）()「」『』—–-]', '', 'g');
$$;

create or replace function public.auto_review_spam(t text)
returns boolean language sql immutable as $$
  select coalesce(t, '') ~* '(測試|test|https?://|www\.|line\.me|加賴|私訊)';
$$;

-- 站上（或待審佇列裡）有沒有看起來是同一家
create or replace function public.auto_review_dup(p_id bigint, p_brand text)
returns boolean language sql stable security definer set search_path = public as $$
  with me as (select public.auto_review_norm(p_brand) n)
  select exists (
    select 1 from public.offers o, me
     where o.id <> p_id and o.status in ('approved', 'pending')
       and (public.auto_review_norm(o.brand) = me.n
            or (least(char_length(public.auto_review_norm(o.brand)), char_length(me.n)) >= 4
                and (public.auto_review_norm(o.brand) like '%' || me.n || '%'
                     or me.n like '%' || public.auto_review_norm(o.brand) || '%')))
  );
$$;

-- ---------------------------------------------------------------------
-- 3. 新投稿
--   AFTER INSERT（理由同 v144：BEFORE 改 status 會被投稿者自己的 RLS 擋下來）。
--   觸發器照名字排序跑：offers_auto_approve（v144）先跑，那個已經放行的這裡就不再動。
-- ---------------------------------------------------------------------
create or replace function public.auto_review_offer()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare v_on boolean;
begin
  if new.status is distinct from 'pending' or new.submitted_by is null then return null; end if;
  select enabled into v_on from public.site_settings where key = 'auto_review';
  if not coalesce(v_on, false) then return null; end if;
  if exists (select 1 from public.profiles p where p.id = new.submitted_by and coalesce(p.is_banned, false)) then
    return null;
  end if;

  if char_length(btrim(coalesce(new.brand, ''))) < 2 then return null; end if;
  if char_length(btrim(coalesce(new.offer, ''))) < 4 then return null; end if;
  if coalesce(array_length(new.regions, 1), 0) = 0 then return null; end if;
  if public.auto_review_spam(coalesce(new.brand, '') || ' ' || coalesce(new.offer, '')) then return null; end if;
  if public.auto_review_dup(new.id, new.brand) then return null; end if;

  update public.offers
     set status = 'approved', auto_approved = true, reviewed_at = now(),
         review_note = '自動審核通過（內容沒有疑慮）'
   where id = new.id and status = 'pending';      -- v144 已經放行的不重寫
  return null;
end $$;
revoke execute on function public.auto_review_offer() from public, anon, authenticated;

drop trigger if exists offers_auto_review on public.offers;
create trigger offers_auto_review
  after insert on public.offers
  for each row execute function public.auto_review_offer();

-- ---------------------------------------------------------------------
-- 4. 修改建議（套用的方式跟 v162 的 auto_apply_offer_edit 一樣：先記下改之前的樣子，可以一鍵還原）
-- ---------------------------------------------------------------------
create or replace function public.auto_review_edit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_on    boolean;
  v_offer public.offers;
  v_old   jsonb;
  v_prev  jsonb;
  v_name  text;
  k       text;
  pv      jsonb;
  ov      jsonb;
begin
  if new.status is distinct from 'pending' or new.proposed_by is null then return null; end if;
  select enabled into v_on from public.site_settings where key = 'auto_review';
  if not coalesce(v_on, false) then return null; end if;
  if exists (select 1 from public.profiles p where p.id = new.proposed_by and coalesce(p.is_banned, false)) then
    return null;
  end if;
  -- v162 的老手自動套用已經處理掉的，這裡不再動
  if (select status from public.offer_edits where id = new.id) is distinct from 'pending' then return null; end if;

  if new.patch is null or new.patch = '{}'::jsonb then return null; end if;
  select * into v_offer from public.offers where id = new.offer_id;
  if v_offer.id is null then return null; end if;
  v_old := to_jsonb(v_offer);

  for k, pv in select key, value from jsonb_each(new.patch) loop
    ov := v_old -> k;
    -- 改店名：留給人看
    if k = 'brand' and btrim(coalesce(pv #>> '{}', '')) <> btrim(coalesce(ov #>> '{}', '')) then return null; end if;
    -- 把原本有填的清空：留給人看
    if (pv is null or pv = 'null'::jsonb or pv = '""'::jsonb or pv = '[]'::jsonb)
       and not (ov is null or ov = 'null'::jsonb or ov = '""'::jsonb or ov = '[]'::jsonb) then
      return null;
    end if;
    -- 像測試或廣告
    if jsonb_typeof(pv) = 'string' and public.auto_review_spam(pv #>> '{}') then return null; end if;
  end loop;
  -- 優惠內容被砍掉一半以上
  if new.patch ? 'offer' and char_length(coalesce(v_offer.offer, '')) >= 10
     and char_length(coalesce(new.patch ->> 'offer', '')) < char_length(coalesce(v_offer.offer, '')) * 0.5 then
    return null;
  end if;

  select coalesce(jsonb_object_agg(x, v_old -> x), '{}'::jsonb) into v_prev from jsonb_object_keys(new.patch) x;
  select display_name into v_name from public.profiles where id = new.proposed_by;
  perform set_config('app.edit_reason', coalesce(nullif(new.reason, ''), '（民眾建議修改）'), true);
  perform set_config('app.edit_actor_name', coalesce(v_name, '一位使用者') || '（建議修改，自動審核通過）', true);
  perform public.apply_offer_edit_patch(new.offer_id, new.patch);

  update public.offer_edits
     set status = 'approved', auto_applied = true, auto_prev = v_prev, reviewed_at = now(),
         review_note = '自動審核通過（內容沒有疑慮）'
   where id = new.id;
  return null;
end $$;
revoke execute on function public.auto_review_edit() from public, anon, authenticated;

drop trigger if exists offer_edits_auto_review on public.offer_edits;
create trigger offer_edits_auto_review
  after insert on public.offer_edits
  for each row execute function public.auto_review_edit();

notify pgrst, 'reload schema';

-- 跑完驗證（應該看到 auto_review 這一列、enabled = false）：
--   select key, enabled from public.site_settings order by key;
