-- celine.fu 吊牌消消樂：訪客刪自己貼的、管理員刪任何一張（2026-12-21，嵐的回饋）
-- 跑在 celine-fu 專案（lwihahcedssmhampedqa）的 SQL Editor。可以重跑。
-- 「刪」其實是把 hidden 勾成 true：網頁上看不到了，資料還在，要救回來把 hidden 改回 false 就好。
--
-- 跑之前：把最下面「換成你的暗號」改成只有你知道的一串字（建議 12 字以上），
-- 之後在 celine.fu 網址後面加 #tags-admin 打開，輸入這串字，訪客吊牌旁邊就會出現 ×。

-- 1. 每張吊牌記一個「刪除用的鑰匙」的雜湊；鑰匙本身只存在貼的人自己的瀏覽器
alter table public.portfolio_tags add column if not exists owner_hash text;

create or replace function public.portfolio_tags_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.portfolio_tags where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'too many tags';
  end if;
  new.label  := btrim(new.label);
  new.hidden := false;
  if new.owner_hash is not null then
    new.owner_hash := encode(sha256(convert_to(new.owner_hash, 'UTF8')), 'hex');
  end if;
  return new;
end $$;

revoke all on public.portfolio_tags from anon;
grant select (id, label, color), insert (label, color, owner_hash) on public.portfolio_tags to anon;

-- 2. 訪客刪自己的：要拿得出當初那把鑰匙
create or replace function public.portfolio_tag_remove(p_id bigint, p_token text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  update public.portfolio_tags set hidden = true
   where id = p_id and owner_hash is not null
     and owner_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex');
  return found;
end $$;

-- 3. 管理員：暗號只存雜湊，anon 讀不到這張表
create table if not exists public.portfolio_admin (pass_hash text primary key);
alter table public.portfolio_admin enable row level security;
revoke all on public.portfolio_admin from anon, authenticated;

create or replace function public.portfolio_admin_ok(p_pass text) returns boolean
language sql security definer set search_path = public as $$
  select exists (select 1 from public.portfolio_admin
                  where pass_hash = encode(sha256(convert_to(coalesce(p_pass, ''), 'UTF8')), 'hex')
                    -- 忘了改預設字就跑的話，那組預設暗號一律不算數
                    and pass_hash <> encode(sha256(convert_to('換成你的暗號', 'UTF8')), 'hex'));
$$;

create or replace function public.portfolio_tag_admin_remove(p_id bigint, p_pass text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.portfolio_admin_ok(p_pass) then
    perform pg_sleep(1);  -- 猜錯慢一秒，拖慢亂試
    return false;
  end if;
  update public.portfolio_tags set hidden = true where id = p_id;
  return found;
end $$;

revoke all on function public.portfolio_tag_remove(bigint, text), public.portfolio_admin_ok(text),
                       public.portfolio_tag_admin_remove(bigint, text) from public;
grant execute on function public.portfolio_tag_remove(bigint, text), public.portfolio_admin_ok(text),
                          public.portfolio_tag_admin_remove(bigint, text) to anon;

-- 4. 設定暗號（改掉引號裡的字再跑；之後想換暗號：先 delete from public.portfolio_admin; 再跑這行）
insert into public.portfolio_admin (pass_hash)
values (encode(sha256(convert_to('換成你的暗號', 'UTF8')), 'hex'))
on conflict do nothing;
