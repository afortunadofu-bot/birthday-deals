-- celine.fu 吊牌消消樂：訪客自己貼的吊牌（2026-12-17）
-- 跑在 celine-fu 專案（lwihahcedssmhampedqa）；2026-12-17 已執行。
-- 訪客只能「新增」和「讀沒被隱藏的」；不能改、不能刪。
-- 想撤掉某張：Table Editor → portfolio_tags → 把那列的 hidden 勾成 true。

create table if not exists public.portfolio_tags (
  id         bigint generated always as identity primary key,
  label      text        not null check (char_length(btrim(label)) between 1 and 10
                                         and label !~* '(https?:|www\.|\.(com|tw|net)|@)'),
  color      char(1)     not null default 'c' check (color in ('c', 'g', 'k')),
  hidden     boolean     not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_tags enable row level security;

drop policy if exists "portfolio_tags read"   on public.portfolio_tags;
drop policy if exists "portfolio_tags insert" on public.portfolio_tags;
create policy "portfolio_tags read"   on public.portfolio_tags for select to anon using (hidden = false);
create policy "portfolio_tags insert" on public.portfolio_tags for insert to anon with check (hidden = false);

-- 防洗版：全站一小時最多 30 張
create or replace function public.portfolio_tags_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.portfolio_tags where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'too many tags';
  end if;
  new.label  := btrim(new.label);
  new.hidden := false;
  return new;
end $$;

drop trigger if exists portfolio_tags_guard on public.portfolio_tags;
create trigger portfolio_tags_guard before insert on public.portfolio_tags
  for each row execute function public.portfolio_tags_guard();

grant usage on schema public to anon;
revoke all on public.portfolio_tags from anon;
grant select (id, label, color), insert (label, color) on public.portfolio_tags to anon;
