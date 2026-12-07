-- =====================================================================
-- v209：待辦清單裡「已收到優惠券」的，可以自己填券的到期日
--
-- 回饋（2026-12-02）：「在待辦清單中已收到優惠券的部分，可以增加自己打優惠的到期時間，
-- 如果還能自動排序更好」。
--
-- 只加一欄。wishlist 本來的 RLS（只能改自己的那幾列）照用，不用另外開權限。
-- 可重複執行。沒跑的話：日期那一格不出現，其他照舊。
-- =====================================================================

alter table public.wishlist add column if not exists coupon_expires date;

notify pgrst, 'reload schema';

-- 跑完驗證（應該回 0 列、沒有錯誤）：
--   select offer_id, coupon_expires from public.wishlist where coupon_expires is not null limit 5;
