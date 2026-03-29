import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, FlatList, StatusBar, TouchableOpacity,
    TextInput, Animated, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useTransactions } from '../context/TransactionContext';
import { Categories, PaymentMethods } from '../constants/theme';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';
import TransactionCard from '../components/TransactionCard';
import EmptyState from '../components/EmptyState';
import ChipSelector from '../components/ChipSelector';
import GradientButton from '../components/GradientButton';

const HistoryScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { transactions } = useTransactions();
    const [search, setSearch] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filterCategories, setFilterCategories] = useState([]);
    const [filterPayments, setFilterPayments] = useState([]);

    const filtered = useMemo(() => {
        let r = [...transactions];
        if (filterType !== 'all') r = r.filter(t => t.type === filterType);
        if (filterCategories.length) r = r.filter(t => filterCategories.includes(t.category));
        if (filterPayments.length) r = r.filter(t => filterPayments.includes(t.paymentMethod));
        if (search.trim()) {
            const q = search.toLowerCase();
            r = r.filter(t => (t.notes || '').toLowerCase().includes(q) || t.category.includes(q) || t.amount.toString().includes(q));
        }
        r.sort((a, b) => new Date(b.date) - new Date(a.date));
        return r;
    }, [transactions, search, filterType, filterCategories, filterPayments]);

    const activeCount = (filterType !== 'all' ? 1 : 0) + filterCategories.length + filterPayments.length;
    const inc = filtered.filter(t => t.type === 'income' && t.status === 'success').reduce((s, t) => s + t.amount, 0);
    const exp = filtered.filter(t => t.type === 'expense' && t.status === 'success').reduce((s, t) => s + t.amount, 0);

    const grouped = useMemo(() => {
        const g = {};
        filtered.forEach(t => {
            const d = new Date(t.date); const today = new Date();
            const y = new Date(today); y.setDate(y.getDate() - 1);
            let label = d.toDateString() === today.toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
            if (!g[label]) g[label] = [];
            g[label].push(t);
        });
        return Object.entries(g).map(([title, data]) => ({ title, data }));
    }, [filtered]);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={colors.statusBar} />
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Transactions</Text>
                <TouchableOpacity onPress={() => setShowFilters(true)} style={[styles.filterBtn, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
                    <Ionicons name="options" size={20} color={colors.primary} />
                    {activeCount > 0 && <View style={[styles.badge, { backgroundColor: colors.primary }]}><Text style={styles.badgeText}>{activeCount}</Text></View>}
                </TouchableOpacity>
            </View>
            <View style={{ paddingHorizontal: Spacing.xl, marginBottom: Spacing.md }}>
                <View style={[styles.searchBar, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
                    <Ionicons name="search" size={20} color={colors.textTertiary} />
                    <TextInput value={search} onChangeText={setSearch} placeholder="Search..." placeholderTextColor={colors.textTertiary} style={[styles.searchInput, { color: colors.text }]} />
                    {search.length > 0 && <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={20} color={colors.textTertiary} /></TouchableOpacity>}
                </View>
            </View>
            <View style={[styles.strip, { paddingHorizontal: Spacing.xl }]}>
                <Text style={[styles.stripLabel, { color: colors.textTertiary }]}>{filtered.length} results</Text>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}><Ionicons name="arrow-down" size={12} color={colors.income} /><Text style={[styles.stripVal, { color: colors.income }]}>₹{inc.toLocaleString('en-IN')}</Text></View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}><Ionicons name="arrow-up" size={12} color={colors.expense} /><Text style={[styles.stripVal, { color: colors.expense }]}>₹{exp.toLocaleString('en-IN')}</Text></View>
                </View>
            </View>
            {filtered.length > 0 ?
                <FlatList data={grouped} keyExtractor={i => i.title} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.xl, paddingBottom: 100 }} renderItem={({ item: group }) => (
                    <View><Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>{group.title}</Text>{group.data.map(txn => <TransactionCard key={txn.id} transaction={txn} index={0} onPress={() => navigation.navigate('AddTransaction', { transaction: txn })} />)}</View>
                )} />
                : <EmptyState icon="search-outline" title="No Results" subtitle="Try different filters" />
            }
            <Modal visible={showFilters} animationType="slide" transparent onRequestClose={() => setShowFilters(false)}>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: colors.surface, borderColor: colors.glassBorder }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Filters</Text>
                            <TouchableOpacity onPress={() => setShowFilters(false)}><Ionicons name="close" size={24} color={colors.text} /></TouchableOpacity>
                        </View>
                        <ChipSelector label="Type" options={[{ id: 'all', label: 'All', icon: 'apps' }, { id: 'income', label: 'Income', icon: 'arrow-down-circle' }, { id: 'expense', label: 'Expense', icon: 'arrow-up-circle' }]} selected={filterType} onSelect={setFilterType} />
                        <ChipSelector label="Categories" options={Categories} selected={filterCategories} onSelect={setFilterCategories} multi />
                        <ChipSelector label="Payment" options={PaymentMethods} selected={filterPayments} onSelect={setFilterPayments} multi />
                        <View style={{ flexDirection: 'row', marginTop: Spacing.xxl }}>
                            <GradientButton title="Clear" variant="outline" onPress={() => { setFilterType('all'); setFilterCategories([]); setFilterPayments([]); }} style={{ flex: 1, marginRight: Spacing.md }} />
                            <GradientButton title="Apply" onPress={() => setShowFilters(false)} style={{ flex: 1 }} />
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: Spacing.xl, paddingBottom: Spacing.md },
    headerTitle: { fontSize: FontSize.xxxl, fontWeight: '800' },
    filterBtn: { width: 44, height: 44, borderRadius: BorderRadius.md, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
    badge: { position: 'absolute', top: -4, right: -4, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
    badgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
    searchBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.lg, borderWidth: 1 },
    searchInput: { flex: 1, fontSize: FontSize.md, marginLeft: Spacing.sm, paddingVertical: Spacing.sm },
    strip: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.lg },
    stripLabel: { fontSize: FontSize.sm, fontWeight: '600' },
    stripVal: { fontSize: FontSize.sm, fontWeight: '700' },
    sectionLabel: { fontSize: FontSize.sm, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: Spacing.lg, marginBottom: Spacing.sm },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { borderTopLeftRadius: BorderRadius.xxl, borderTopRightRadius: BorderRadius.xxl, borderWidth: 1, borderBottomWidth: 0, padding: Spacing.xxl, maxHeight: '80%' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xxl },
    modalTitle: { fontSize: FontSize.xxl, fontWeight: '700' },
});

export default HistoryScreen;
