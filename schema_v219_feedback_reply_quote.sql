-- =====================================================================
-- v219：回饋的回覆通知附上「他當時說了什麼」
--
--   背景（celine）：「回覆要讓使用者看到他之前留言了什麼」。
--   問卷的回覆（v217）本來就有；問題回報／建議／一句回饋走的是 v34 的
--   admin_resolve_feedback，通知裡只有回覆，沒有原本的留言。
--
--   - admin_resolve_feedback：插通知時多寫 title＝他當時的留言（超過 60 字截斷加「…」）。
--     參數、回傳型別都跟 v34 一樣，前端不用改呼叫方式。
--   - 補舊的：已經寄出去、title 還是空的 feedback_reply 通知，照「同一個人＋回覆內容一樣」
--     找回那一則留言補上（同一個人用同一句預設訊息回了好幾則的，取通知發出前最近的那一則）。
--     只更新 title，不刪不改其他欄位。
--
--   可重複執行。
-- =====================================================================

create or replace function public.admin_resolve_feedback(p_id bigint, p_reply text default '')
returns void language plpgsql security definer set search_path = public as $$
declare v_user uuid; v_reply text; v_msg text;
begin
  if not public.is_admin() then
    raise exception '只有管理員可以處理問題回報';
  end if;

  v_reply := coalesce(nullif(trim(p_reply), ''), '你回報的內容我們已經處理完成，謝謝提供！');

  update public.site_feedback
     set status = 'resolved', admin_reply = v_reply
   where id = p_id
   returning user_id, message into v_user, v_msg;

  if v_user is not null then
    insert into public.notifications (user_id, kind, brand, title, body_preview, actor_name)
    values (v_user, 'feedback_reply', '',
            case when char_length(coalesce(v_msg, '')) > 60 then left(v_msg, 59) || '…' else coalesce(v_msg, '') end,
            left(v_reply, 160), '管理員');
  end if;
end $$;

grant execute on function public.admin_resolve_feedback(bigint, text) to authenticated;
revoke execute on function public.admin_resolve_feedback(bigint, text) from public;

-- 補舊通知的 title
with pick as (
  select n.id,
         (select sf.message
            from public.site_feedback sf
           where sf.user_id = n.user_id
             and left(coalesce(sf.admin_reply, ''), 160) = n.body_preview
             and sf.created_at <= n.created_at
           order by sf.created_at desc
           limit 1) as message
    from public.notifications n
   where n.kind = 'feedback_reply'
     and n.title = ''
)
update public.notifications n
   set title = case when char_length(p.message) > 60 then left(p.message, 59) || '…' else p.message end
  from pick p
 where n.id = p.id
   and coalesce(p.message, '') <> '';
