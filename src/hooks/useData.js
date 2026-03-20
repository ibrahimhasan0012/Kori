import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

// ─────────────────────────────────────────
// useWallets
// ─────────────────────────────────────────
export function useWallets() {
  const { user } = useAuth();
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWallets = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });
    setWallets(data || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchWallets(); }, [fetchWallets]);

  const addWallet = async (wallet) => {
    const { data, error } = await supabase
      .from('wallets')
      .insert({ ...wallet, user_id: user.id })
      .select().single();
    if (!error) setWallets(prev => [...prev, data]);
    return { data, error };
  };

  const updateWallet = async (id, updates) => {
    const { data, error } = await supabase
      .from('wallets').update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id).select().single();
    if (!error) setWallets(prev => prev.map(w => w.id === id ? data : w));
    return { data, error };
  };

  const deleteWallet = async (id) => {
    const { error } = await supabase.from('wallets').delete().eq('id', id);
    if (!error) setWallets(prev => prev.filter(w => w.id !== id));
    return { error };
  };

  const totalBalance = wallets.reduce((sum, w) => sum + (w.balance || 0), 0);

  return { wallets, loading, totalBalance, addWallet, updateWallet, deleteWallet, refetch: fetchWallets };
}

// ─────────────────────────────────────────
// useTransactions
// ─────────────────────────────────────────
export function useTransactions({ limit = 50, walletId = null } = {}) {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    let query = supabase
      .from('transactions')
      .select('*, wallets(name, icon, color)')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .limit(limit);
    if (walletId) query = query.eq('wallet_id', walletId);
    const { data } = await query;
    setTransactions(data || []);
    setLoading(false);
  }, [user, limit, walletId]);

  useEffect(() => { fetchTransactions(); }, [fetchTransactions]);

  const addTransaction = async (tx) => {
    const { data, error } = await supabase
      .from('transactions')
      .insert({ ...tx, user_id: user.id })
      .select('*, wallets(name, icon, color)').single();
    if (!error) setTransactions(prev => [data, ...prev]);
    return { data, error };
  };

  const deleteTransaction = async (id) => {
    const { error } = await supabase.from('transactions').delete().eq('id', id);
    if (!error) setTransactions(prev => prev.filter(t => t.id !== id));
    return { error };
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return { transactions, loading, totalIncome, totalExpense, addTransaction, deleteTransaction, refetch: fetchTransactions };
}

// ─────────────────────────────────────────
// useBudgets
// ─────────────────────────────────────────
export function useBudgets() {
  const { user } = useAuth();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBudgets = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('budgets').select('*').eq('user_id', user.id).order('category');
    setBudgets(data || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchBudgets(); }, [fetchBudgets]);

  const addBudget = async (budget) => {
    const { data, error } = await supabase
      .from('budgets').insert({ ...budget, user_id: user.id }).select().single();
    if (!error) setBudgets(prev => [...prev, data]);
    return { data, error };
  };

  const updateBudget = async (id, updates) => {
    const { data, error } = await supabase
      .from('budgets').update(updates).eq('id', id).select().single();
    if (!error) setBudgets(prev => prev.map(b => b.id === id ? data : b));
    return { data, error };
  };

  const deleteBudget = async (id) => {
    const { error } = await supabase.from('budgets').delete().eq('id', id);
    if (!error) setBudgets(prev => prev.filter(b => b.id !== id));
    return { error };
  };

  return { budgets, loading, addBudget, updateBudget, deleteBudget, refetch: fetchBudgets };
}

// ─────────────────────────────────────────
// useRecurringBills
// ─────────────────────────────────────────
export function useRecurringBills() {
  const { user } = useAuth();
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBills = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('recurring_bills').select('*').eq('user_id', user.id)
      .eq('is_active', true).order('next_due_date');
    setBills(data || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchBills(); }, [fetchBills]);

  const addBill = async (bill) => {
    const { data, error } = await supabase
      .from('recurring_bills').insert({ ...bill, user_id: user.id }).select().single();
    if (!error) setBills(prev => [...prev, data]);
    return { data, error };
  };

  const deleteBill = async (id) => {
    const { error } = await supabase.from('recurring_bills').delete().eq('id', id);
    if (!error) setBills(prev => prev.filter(b => b.id !== id));
    return { error };
  };

  return { bills, loading, addBill, deleteBill, refetch: fetchBills };
}
