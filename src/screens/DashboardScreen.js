import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Animated,
    Dimensions,
    StatusBar,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';
import { Categories } from '../constants/theme';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';
import GlassCard from '../components/GlassCard';
import TransactionCard from '../components/TransactionCard';
import EmptyState from '../components/EmptyState';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { user } = useAuth();
    const { transactions, getStats, getCategoryBreakdown, loading, refreshTransactions } =
        useTransactions();
    const [refreshing, setRefreshing] = useState(false);

    const headerAnim = useRef(new Animated.Value(0)).current;
    const cardsAnim = useRef(new Animated.Value(0)).current;
    const balanceScale = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.stagger(150, [
            Animated.spring(headerAnim, {
                toValue: 1,
                useNativeDriver: true,
                speed: 8,
                bounciness: 6,
            }),
            Animated.spring(balanceScale, {
                toValue: 1,
                useNativeDriver: true,
                speed: 6,
                bounciness: 10,
            }),
            Animated.spring(cardsAnim, {
                toValue: 1,
                useNativeDriver: true,
                speed: 8,
                bounciness: 4,
            }),
        ]).start();
    }, []);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await refreshTransactions();
        setRefreshing(false);
    }, []);

    const stats = getStats();
    const categoryBreakdown = getCategoryBreakdown();
    const recentTransactions = transactions.slice(0, 5);

    const totalExpense = stats.totalExpense || 1;
    const categoryData = Object.entries(categoryBreakdown)
        .map(([key, value]) => {
            const cat = Categories.find(c => c.id === key);
            return {
                id: key,
                label: cat?.label || key,
                color: cat?.color || '#999',
                icon: cat?.icon || 'ellipsis-horizontal',
                amount: value,
                percentage: Math.round((value / totalExpense) * 100),
            };
        })
        .sort((a, b) => b.amount - a.amount);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={colors.statusBar} />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
                }
            >
                {/* Header */}
                <Animated.View
                    style={[
                        styles.header,
                        {
                            opacity: headerAnim,
                            transform: [
                                {
                                    translateY: headerAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [-20, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    <View>
                        <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                            {getGreeting()} 👋
                        </Text>
                        <Text style={[styles.userName, { color: colors.text }]}>
                            {user?.name || 'User'}
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Profile')}
                        style={[styles.avatarContainer, { backgroundColor: colors.primary + '20' }]}
                    >
                        <Text style={[styles.avatarText, { color: colors.primary }]}>
                            {user?.avatar || 'U'}
                        </Text>
                    </TouchableOpacity>
                </Animated.View>

                {/* Balance Card */}
                <Animated.View
                    style={{
                        transform: [{ scale: balanceScale }],
                        opacity: balanceScale,
                    }}
                >
                    <LinearGradient
                        colors={colors.primaryGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.balanceCard}
                    >
                        {/* Decorative circles */}
                        <View style={[styles.decoCircle, styles.decoCircle1]} />
                        <View style={[styles.decoCircle, styles.decoCircle2]} />

                        <Text style={styles.balanceLabel}>Total Balance</Text>
                        <Text style={styles.balanceAmount}>
                            ₹{stats.balance.toLocaleString('en-IN')}
                        </Text>

                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <View style={[styles.statIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                    <Ionicons name="arrow-down" size={16} color="#55EFC4" />
                                </View>
                                <View>
                                    <Text style={styles.statLabel}>Income</Text>
                                    <Text style={styles.statValue}>
                                        ₹{stats.totalIncome.toLocaleString('en-IN')}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <View style={[styles.statIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                    <Ionicons name="arrow-up" size={16} color="#FF7675" />
                                </View>
                                <View>
                                    <Text style={styles.statLabel}>Expense</Text>
                                    <Text style={styles.statValue}>
                                        ₹{stats.totalExpense.toLocaleString('en-IN')}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Quick Actions */}
                <Animated.View
                    style={[
                        styles.section,
                        {
                            opacity: cardsAnim,
                            transform: [
                                {
                                    translateY: cardsAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [30, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
                    <View style={styles.actionsGrid}>
                        {[
                            { icon: 'add-circle', label: 'Add', color: colors.primary, screen: 'AddTransaction' },
                            { icon: 'time', label: 'History', color: colors.secondary, screen: 'History' },
                            { icon: 'analytics', label: 'Analytics', color: colors.accent, screen: 'History' },
                            { icon: 'person', label: 'Profile', color: colors.success, screen: 'Profile' },
                        ].map((action, i) => (
                            <TouchableOpacity
                                key={i}
                                activeOpacity={0.7}
                                onPress={() => navigation.navigate(action.screen)}
                            >
                                <GlassCard intensity="medium" style={styles.actionCard}>
                                    <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                                        <Ionicons name={action.icon} size={24} color={action.color} />
                                    </View>
                                    <Text style={[styles.actionLabel, { color: colors.text }]}>
                                        {action.label}
                                    </Text>
                                </GlassCard>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                {/* Expense Breakdown */}
                {categoryData.length > 0 && (
                    <Animated.View
                        style={[
                            styles.section,
                            {
                                opacity: cardsAnim,
                                transform: [
                                    { translateY: cardsAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) },
                                ],
                            },
                        ]}
                    >
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Expense Breakdown
                        </Text>
                        <GlassCard intensity="medium">
                            {categoryData.map((cat, i) => (
                                <View key={cat.id}>
                                    <View style={styles.breakdownRow}>
                                        <View style={[styles.breakdownIcon, { backgroundColor: cat.color + '20' }]}>
                                            <Ionicons name={cat.icon} size={16} color={cat.color} />
                                        </View>
                                        <View style={styles.breakdownDetails}>
                                            <View style={styles.breakdownHeader}>
                                                <Text style={[styles.breakdownLabel, { color: colors.text }]}>
                                                    {cat.label}
                                                </Text>
                                                <Text style={[styles.breakdownAmount, { color: colors.text }]}>
                                                    ₹{cat.amount.toLocaleString('en-IN')}
                                                </Text>
                                            </View>
                                            <View style={styles.progressContainer}>
                                                <View
                                                    style={[
                                                        styles.progressBg,
                                                        { backgroundColor: colors.divider },
                                                    ]}
                                                >
                                                    <Animated.View
                                                        style={[
                                                            styles.progressFill,
                                                            {
                                                                backgroundColor: cat.color,
                                                                width: `${cat.percentage}%`,
                                                            },
                                                        ]}
                                                    />
                                                </View>
                                                <Text style={[styles.percentage, { color: colors.textTertiary }]}>
                                                    {cat.percentage}%
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                    {i < categoryData.length - 1 && (
                                        <View style={[styles.divider, { backgroundColor: colors.divider }]} />
                                    )}
                                </View>
                            ))}
                        </GlassCard>
                    </Animated.View>
                )}

                {/* Recent Transactions */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Recent Transactions
                        </Text>
                        {transactions.length > 5 && (
                            <TouchableOpacity onPress={() => navigation.navigate('History')}>
                                <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {recentTransactions.length > 0 ? (
                        recentTransactions.map((txn, i) => (
                            <TransactionCard
                                key={txn.id}
                                transaction={txn}
                                index={i}
                                onPress={() => navigation.navigate('AddTransaction', { transaction: txn })}
                            />
                        ))
                    ) : (
                        <EmptyState />
                    )}
                </View>

                {/* Bottom spacer for FAB */}
                <View style={{ height: 80 }} />
            </ScrollView>

            {/* FAB */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('AddTransaction')}
            >
                <LinearGradient
                    colors={colors.primaryGradient}
                    style={styles.fabGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Ionicons name="add" size={28} color="#FFFFFF" />
                </LinearGradient>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { paddingTop: 60, paddingHorizontal: Spacing.xl },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    greeting: { fontSize: FontSize.md, marginBottom: 2 },
    userName: { fontSize: FontSize.xxl, fontWeight: '800' },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: { fontSize: FontSize.xl, fontWeight: '700' },

    // Balance Card
    balanceCard: {
        borderRadius: BorderRadius.xxl,
        padding: Spacing.xxl,
        marginBottom: Spacing.xxl,
        overflow: 'hidden',
    },
    decoCircle: {
        position: 'absolute',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 9999,
    },
    decoCircle1: { width: 150, height: 150, top: -40, right: -40 },
    decoCircle2: { width: 100, height: 100, bottom: -20, left: -20 },
    balanceLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: FontSize.md,
        fontWeight: '600',
        marginBottom: Spacing.xs,
    },
    balanceAmount: {
        color: '#FFFFFF',
        fontSize: FontSize.display,
        fontWeight: '800',
        letterSpacing: -1,
        marginBottom: Spacing.xl,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    statIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.sm,
    },
    statLabel: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: FontSize.xs,
        fontWeight: '500',
    },
    statValue: {
        color: '#FFFFFF',
        fontSize: FontSize.lg,
        fontWeight: '700',
    },
    statDivider: {
        width: 1,
        height: 36,
        backgroundColor: 'rgba(255,255,255,0.15)',
        marginHorizontal: Spacing.lg,
    },

    // Sections
    section: { marginBottom: Spacing.xxl },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: FontSize.xl,
        fontWeight: '700',
        marginBottom: Spacing.lg,
    },
    seeAll: { fontSize: FontSize.md, fontWeight: '600' },

    // Quick Actions
    actionsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: Spacing.md,
    },
    actionCard: {
        width: (width - Spacing.xl * 2 - Spacing.md * 3) / 4,
        alignItems: 'center',
    },
    actionIcon: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    actionLabel: { fontSize: FontSize.xs, fontWeight: '600' },

    // Breakdown
    breakdownRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
    },
    breakdownIcon: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    breakdownDetails: { flex: 1 },
    breakdownHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    breakdownLabel: { fontSize: FontSize.md, fontWeight: '600' },
    breakdownAmount: { fontSize: FontSize.md, fontWeight: '700' },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressBg: {
        flex: 1,
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        marginRight: Spacing.sm,
    },
    progressFill: { height: '100%', borderRadius: 3 },
    percentage: { fontSize: FontSize.xs, fontWeight: '600', width: 35, textAlign: 'right' },
    divider: { height: 1, marginVertical: Spacing.xs },

    // FAB
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        shadowColor: '#6C5CE7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    fabGradient: {
        width: 58,
        height: 58,
        borderRadius: 29,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default DashboardScreen;
