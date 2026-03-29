import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

const USERS_KEY = '@transaction_app_users';
const CURRENT_USER_KEY = '@transaction_app_current_user';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const savedUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
        } catch (e) {
            console.error('Auth check failed:', e);
        } finally {
            setLoading(false);
        }
    };

    const signup = async (name, email, password) => {
        try {
            const usersRaw = await AsyncStorage.getItem(USERS_KEY);
            const users = usersRaw ? JSON.parse(usersRaw) : [];

            if (users.find(u => u.email === email)) {
                throw new Error('An account with this email already exists');
            }

            const newUser = {
                id: Date.now().toString(),
                name,
                email,
                password,
                createdAt: new Date().toISOString(),
                avatar: name.charAt(0).toUpperCase(),
            };

            users.push(newUser);
            await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

            const { password: _, ...safeUser } = newUser;
            await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
            setUser(safeUser);
            return safeUser;
        } catch (e) {
            throw e;
        }
    };

    const login = async (email, password) => {
        try {
            const usersRaw = await AsyncStorage.getItem(USERS_KEY);
            const users = usersRaw ? JSON.parse(usersRaw) : [];

            const found = users.find(u => u.email === email && u.password === password);
            if (!found) {
                throw new Error('Invalid email or password');
            }

            const { password: _, ...safeUser } = found;
            await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
            setUser(safeUser);
            return safeUser;
        } catch (e) {
            throw e;
        }
    };

    const logout = async () => {
        await AsyncStorage.removeItem(CURRENT_USER_KEY);
        setUser(null);
    };

    const updateProfile = async (updates) => {
        const updated = { ...user, ...updates };
        await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
        setUser(updated);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
