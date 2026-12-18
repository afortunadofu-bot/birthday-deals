-- =====================================================================
-- v217：問卷留言可以回覆，填問卷的會員會收到站內通知
--
--   背景（celine）：問卷裡有人提的功能其實已經有了，想發通知告訴他
--   「其實這個功能在哪裡」，順便謝謝他的回饋。
--
--   - survey_responses 多兩欄：reply（管理員回覆）、replied_at
--   - notifications.kind 多一種 'survey_reply'
--     （跟 v34／v39 一樣：先找出現有的 kind check 再重建，不猜名字；
--      表裡已經有的 kind 一律保留，不會因為少列一種就跑失敗）
--   - admin_reply_survey(p_id, p_reply)：只有管理員能呼叫。
--     寫回覆；填的人是會員就插一筆通知（title 放他當時留的話，讓他知道在回哪一則）。
--     訪客沒有帳號，回傳 false（畫面上會說「訪客收不到通知」）。
--     同一則可以再回覆一次（改字），會再發一則通知。
--
--   可重複執行。
-- =====================================================================

alter table public.survey_responses
  add column if not exists reply      text not null default '' check (char_length(reply) <= 500),
  add column if not exists replied_at timestamptz;

do $$
declare c record; v_kinds text;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_attribute att on att.attrelid = rel.oid and att.attnum = any(con.conkey)
    where rel.relname = 'notifications' and con.contype = 'c' and att.attname = 'kind'
  loop
    execute format('alter table public.notifications drop constraint %I', c.conname);
  end loop;

  select string_agg(quote_literal(k), ',' order by k) into v_kinds
  from (
    select unnest(array['wishlist_comment','feedback_reply','announcement','survey_reply']) as k
    union
    select distinct kind from public.notifications
  ) x;

  execute format('alter table public.notifications add constraint notifications_kind_check check (kind in (%s))', v_kinds);
end $$;

create or replace function public.admin_reply_survey(p_id bigint, p_reply text)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_reply   text := left(trim(coalesce(p_reply, '')), 500);
  v_user    uuid;
  v_comment text;
begin
  if not public.is_admin() then
    raise exception '只有管理員可以回覆問卷';
  end if;
  if v_reply = '' then
    raise exception '回覆內容不能空白';
  end if;

  update public.survey_responses
     set reply = v_reply, replied_at = now()
   where id = p_id
   returning user_id, comment into v_user, v_comment;

  if not found then
    raise exception '找不到這份問卷';
  end if;

  if v_user is null then
    return false;
  end if;

  insert into public.notifications (user_id, kind, brand, title, body_preview, actor_name)
  values (v_user, 'survey_reply', '', left(coalesce(v_comment, ''), 60), left(v_reply, 300), '壽星日');
  return true;
end $$;

grant execute on function public.admin_reply_survey(bigint, text) to authenticated;
revoke execute on function public.admin_reply_survey(bigint, text) from public;
