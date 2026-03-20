-- ============================================================
-- KORI DATABASE SCHEMA
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ─────────────────────────────────────────
-- 1. WALLETS
-- ─────────────────────────────────────────
create table public.wallets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  type text not null check (type in ('cash', 'bank', 'mobile', 'investment', 'other')),
  balance numeric(14, 2) default 0,
  currency text default 'BDT',
  icon text default 'account_balance_wallet',
  color text default 'primary',
  is_default boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.wallets enable row level security;
create policy "Users manage own wallets" on wallets
  using (auth.uid() = user_id);
create policy "Users insert own wallets" on wallets for insert
  with check (auth.uid() = user_id);
create policy "Users update own wallets" on wallets for update
  using (auth.uid() = user_id);
create policy "Users delete own wallets" on wallets for delete
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- 2. TRANSACTIONS
-- ─────────────────────────────────────────
create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  wallet_id uuid references public.wallets on delete cascade,
  type text not null check (type in ('income', 'expense', 'transfer')),
  amount numeric(14, 2) not null,
  category text not null default 'Other',
  title text not null,
  notes text,
  tags text[],
  date timestamptz not null default now(),
  created_at timestamptz default now()
);

alter table public.transactions enable row level security;
create policy "Users manage own transactions" on transactions
  using (auth.uid() = user_id);
create policy "Users insert own transactions" on transactions for insert
  with check (auth.uid() = user_id);
create policy "Users update own transactions" on transactions for update
  using (auth.uid() = user_id);
create policy "Users delete own transactions" on transactions for delete
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- 3. BUDGETS
-- ─────────────────────────────────────────
create table public.budgets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  category text not null,
  monthly_limit numeric(14, 2) not null,
  icon text default 'category',
  color text default 'primary',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, category)
);

alter table public.budgets enable row level security;
create policy "Users manage own budgets" on budgets
  using (auth.uid() = user_id);
create policy "Users insert own budgets" on budgets for insert
  with check (auth.uid() = user_id);
create policy "Users update own budgets" on budgets for update
  using (auth.uid() = user_id);
create policy "Users delete own budgets" on budgets for delete
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- 4. RECURRING BILLS
-- ─────────────────────────────────────────
create table public.recurring_bills (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  wallet_id uuid references public.wallets on delete set null,
  title text not null,
  amount numeric(14, 2) not null,
  category text default 'Bill',
  frequency text not null check (frequency in ('daily', 'weekly', 'monthly', 'yearly')),
  next_due_date date not null,
  icon text default 'repeat',
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.recurring_bills enable row level security;
create policy "Users manage own recurring bills" on recurring_bills
  using (auth.uid() = user_id);
create policy "Users insert own recurring bills" on recurring_bills for insert
  with check (auth.uid() = user_id);
create policy "Users update own recurring bills" on recurring_bills for update
  using (auth.uid() = user_id);
create policy "Users delete own recurring bills" on recurring_bills for delete
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- 5. SEED DEFAULT BUDGETS (optional trigger)
-- ─────────────────────────────────────────
-- Auto-update wallet balance when a transaction is added
create or replace function public.update_wallet_balance()
returns trigger as $$
begin
  if NEW.type = 'expense' then
    update public.wallets set balance = balance - NEW.amount, updated_at = now()
    where id = NEW.wallet_id;
  elsif NEW.type = 'income' then
    update public.wallets set balance = balance + NEW.amount, updated_at = now()
    where id = NEW.wallet_id;
  end if;
  return NEW;
end;
$$ language plpgsql security definer;

create trigger on_transaction_inserted
  after insert on public.transactions
  for each row execute procedure public.update_wallet_balance();
