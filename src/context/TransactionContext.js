import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

const TransactionContext = createContext();

const TRANSACTIONS_KEY = '@transaction_app_transactions';

const SAMPLE_TRANSACTIONS = [
    {
        id: '1',
        amount: 45000,
        type: 'income',
        category: 'salary',
        paymentMethod: 'net_banking',
        bankName: 'HDFC Bank',
        date: new Date(2026, 2, 28, 9, 0).toISOString(),
        notes: 'March salary credited',
        status: 'success',
    },
    {
        id: '2',
        amount: 1250,
        type: 'expense',
        category: 'food',
        paymentMethod: 'upi',
        bankName: 'Google Pay',
        date: new Date(2026, 2, 28, 13, 30).toISOString(),
        notes: 'Lunch with team',
        status: 'success',
    },
    {
        id: '3',
        amount: 3500,
        type: 'expense',
        category: 'shopping',
        paymentMethod: 'credit_card',
        bankName: 'ICICI Bank',
        date: new Date(2026, 2, 27, 18, 15).toISOString(),
        notes: 'Online shopping - Amazon',
        status: 'success',
    },
    {
        id: '4',
        amount: 2100,
        type: 'expense',
        category: 'bills',
        paymentMethod: 'upi',
        bankName: 'PhonePe',
        date: new Date(2026, 2, 27, 10, 0).toISOString(),
        notes: 'Electricity bill payment',
        status: 'success',
    },
    {
        id: '5',
        amount: 850,
        type: 'expense',
        category: 'travel',
        paymentMethod: 'cash',
        bankName: '',
        date: new Date(2026, 2, 26, 8, 45).toISOString(),
        notes: 'Cab to office',
        status: 'success',
    },
    {
        id: '6',
        amount: 15000,
        type: 'income',
        category: 'others',
        paymentMethod: 'net_banking',
        bankName: 'SBI',
        date: new Date(2026, 2, 25, 14, 0).toISOString(),
        notes: 'Freelance project payment',
        status: 'success',
    },
    {
        id: '7',
        amount: 4200,
        type: 'expense',
        category: 'shopping',
        paymentMethod: 'debit_card',
        bankName: 'Axis Bank',
        date: new Date(2026, 2, 24, 16, 30).toISOString(),
        notes: 'New headphones',
        status: 'success',
    },
    {
        id: '8',
        amount: 500,
        type: 'expense',
        category: 'food',
        paymentMethod: 'upi',
        bankName: 'Google Pay',
        date: new Date(2026, 2, 24, 20, 0).toISOString(),
        notes: 'Dinner - Swiggy',
        status: 'pending',
    },
    {
        id: '9',
        amount: 8000,
        type: 'expense',
        category: 'bills',
        paymentMethod: 'net_banking',
        bankName: 'HDFC Bank',
        date: new Date(2026, 2, 23, 11, 0).toISOString(),
        notes: 'Internet & TV subscription',
        status: 'success',
    },
    {
        id: '10',
        amount: 1800,
        type: 'expense',
        category: 'travel',
        paymentMethod: 'upi',
        bankName: 'Paytm',
        date: new Date(2026, 2, 22, 7, 30).toISOString(),
        notes: 'Metro recharge',
        status: 'failed',
    },
];

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            loadTransactions();
        } else {
            setTransactions([]);
            setLoading(false);
        }
    }, [user]);

    const getKey = () => `${TRANSACTIONS_KEY}_${user?.id}`;

    const loadTransactions = async () => {
        setLoading(true);
        try {
            const saved = await AsyncStorage.getItem(getKey());
            if (saved) {
                setTransactions(JSON.parse(saved));
            } else {
                // seed with sample data on first run
                setTransactions(SAMPLE_TRANSACTIONS);
                await AsyncStorage.setItem(getKey(), JSON.stringify(SAMPLE_TRANSACTIONS));
            }
        } catch (e) {
            console.error('Load transactions failed:', e);
        } finally {
            setLoading(false);
        }
    };

    const saveTransactions = async (txns) => {
        setTransactions(txns);
        await AsyncStorage.setItem(getKey(), JSON.stringify(txns));
    };

    const addTransaction = async (txn) => {
        const newTxn = {
            ...txn,
            id: Date.now().toString(),
            date: txn.date || new Date().toISOString(),
        };
        const updated = [newTxn, ...transactions];
        await saveTransactions(updated);
        return newTxn;
    };

    const updateTransaction = async (id, updates) => {
        const updated = transactions.map(t => (t.id === id ? { ...t, ...updates } : t));
        await saveTransactions(updated);
    };

    const deleteTransaction = async (id) => {
        const updated = transactions.filter(t => t.id !== id);
        await saveTransactions(updated);
    };

    const getStats = () => {
        const income = transactions
            .filter(t => t.type === 'income' && t.status === 'success')
            .reduce((sum, t) => sum + t.amount, 0);
        const expense = transactions
            .filter(t => t.type === 'expense' && t.status === 'success')
            .reduce((sum, t) => sum + t.amount, 0);
        return {
            totalIncome: income,
            totalExpense: expense,
            balance: income - expense,
            totalTransactions: transactions.length,
        };
    };

    const getCategoryBreakdown = () => {
        const breakdown = {};
        transactions
            .filter(t => t.type === 'expense' && t.status === 'success')
            .forEach(t => {
                breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
            });
        return breakdown;
    };

    const getMonthlyData = () => {
        const months = {};
        transactions
            .filter(t => t.status === 'success')
            .forEach(t => {
                const d = new Date(t.date);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
                if (!months[key]) months[key] = { income: 0, expense: 0 };
                months[key][t.type] += t.amount;
            });
        return months;
    };

    const exportCSV = () => {
        const headers = 'Date,Type,Category,Amount,Payment Method,Bank,Status,Notes\n';
        const rows = transactions.map(t => {
            const d = new Date(t.date);
            return `${d.toLocaleDateString()},${t.type},${t.category},${t.amount},${t.paymentMethod},${t.bankName || ''},${t.status},"${t.notes || ''}"`;
        });
        return headers + rows.join('\n');
    };

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                loading,
                addTransaction,
                updateTransaction,
                deleteTransaction,
                getStats,
                getCategoryBreakdown,
                getMonthlyData,
                exportCSV,
                refreshTransactions: loadTransactions,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
};

export const useTransactions = () => useContext(TransactionContext);
