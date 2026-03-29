import React, { useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, StatusBar,
    TouchableOpacity, Animated, Alert, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';

const ProfileScreen = ({ navigation }) => {
    const { colors, isDark, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const { transactions, getStats, exportCSV } = useTransactions();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(40)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    const stats = getStats();

    const handleExport = async () => {
        try {
            const csv = exportCSV();
            await Share.share({ message: csv, title: 'Transactions Export' });
        } catch (e) {
            Alert.alert('Error', 'Failed to export transactions');
        }
    };

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: logout },
        ]);
    };

    const MenuItem = ({ icon, label, subtitle, onPress, color, showToggle, toggleValue }) => (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: (color || colors.primary) + '15' }]}>
                <Ionicons name={icon} size={20} color={color || colors.primary} />
            </View>
            <View style={styles.menuContent}>
                <Text style={[styles.menuLabel, { color: colors.text }]}>{label}</Text>
                {subtitle && <Text style={[styles.menuSub, { color: colors.textTertiary }]}>{subtitle}</Text>}
            </View>
            {showToggle ? (
                <View style={[styles.toggle, { backgroundColor: toggleValue ? colors.primary : colors.textTertiary }]}>
                    <Animated.View style={[styles.toggleKnob, { transform: [{ translateX: toggleValue ? 18 : 2 }] }]} />
                </View>
            ) : (
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
            )}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={colors.statusBar} />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
                    {/* Profile Header */}
                    <LinearGradient colors={colors.primaryGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.profileCard}>
                        <View style={[styles.decoCircle, styles.dc1]} />
                        <View style={[styles.decoCircle, styles.dc2]} />
                        <View style={styles.avatarLg}>
                            <Text style={styles.avatarLgText}>{user?.avatar || 'U'}</Text>
                        </View>
                        <Text style={styles.profileName}>{user?.name || 'User'}</Text>
                        <Text style={styles.profileEmail}>{user?.email || ''}</Text>
                        <View style={styles.profileStats}>
                            <View style={styles.profileStatItem}>
                                <Text style={styles.profileStatValue}>{stats.totalTransactions}</Text>
                                <Text style={styles.profileStatLabel}>Transactions</Text>
                            </View>
                            <View style={[styles.profileStatDivider]} />
                            <View style={styles.profileStatItem}>
                                <Text style={styles.profileStatValue}>₹{(stats.totalIncome / 1000).toFixed(1)}K</Text>
                                <Text style={styles.profileStatLabel}>Income</Text>
                            </View>
                            <View style={styles.profileStatDivider} />
                            <View style={styles.profileStatItem}>
                                <Text style={styles.profileStatValue}>₹{(stats.totalExpense / 1000).toFixed(1)}K</Text>
                                <Text style={styles.profileStatLabel}>Expense</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Menu Items */}
                    <GlassCard intensity="heavy" style={{ marginBottom: Spacing.lg }}>
                        <MenuItem icon={isDark ? "moon" : "sunny"} label="Dark Mode" subtitle={isDark ? "On" : "Off"} onPress={toggleTheme} showToggle toggleValue={isDark} color={isDark ? '#A29BFE' : '#FDCB6E'} />
                        <View style={[styles.menuDivider, { backgroundColor: colors.divider }]} />
                        <MenuItem icon="download-outline" label="Export CSV" subtitle="Download all transactions" onPress={handleExport} color="#00CEC9" />
                    </GlassCard>

                    <GlassCard intensity="heavy" style={{ marginBottom: Spacing.lg }}>
                        <MenuItem icon="notifications-outline" label="Notifications" subtitle="Reminders & alerts" onPress={() => Alert.alert('Coming Soon', 'Push notifications will be available soon!')} color="#FDCB6E" />
                        <View style={[styles.menuDivider, { backgroundColor: colors.divider }]} />
                        <MenuItem icon="shield-checkmark-outline" label="Privacy" subtitle="Data & security" onPress={() => { }} color="#55EFC4" />
                        <View style={[styles.menuDivider, { backgroundColor: colors.divider }]} />
                        <MenuItem icon="help-circle-outline" label="Help & Support" subtitle="FAQs and contact" onPress={() => { }} color="#74B9FF" />
                    </GlassCard>

                    <GradientButton title="Sign Out" onPress={handleLogout} variant="danger" size="lg" fullWidth icon={<Ionicons name="log-out-outline" size={20} color="#FFF" />} style={{ marginBottom: Spacing.xxxl }} />

                    <Text style={[styles.version, { color: colors.textTertiary }]}>TransactPro v1.0.0</Text>
                </Animated.View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { paddingTop: 60, paddingHorizontal: Spacing.xl, paddingBottom: 40 },
    profileCard: { borderRadius: BorderRadius.xxl, padding: Spacing.xxl, alignItems: 'center', marginBottom: Spacing.xxl, overflow: 'hidden' },
    decoCircle: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 9999 },
    dc1: { width: 120, height: 120, top: -30, right: -30 },
    dc2: { width: 80, height: 80, bottom: -20, left: -20 },
    avatarLg: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.md },
    avatarLgText: { color: '#FFF', fontSize: FontSize.xxxl, fontWeight: '800' },
    profileName: { color: '#FFF', fontSize: FontSize.xxl, fontWeight: '800', marginBottom: 2 },
    profileEmail: { color: 'rgba(255,255,255,0.7)', fontSize: FontSize.md, marginBottom: Spacing.xl },
    profileStats: { flexDirection: 'row', width: '100%', justifyContent: 'space-around' },
    profileStatItem: { alignItems: 'center' },
    profileStatValue: { color: '#FFF', fontSize: FontSize.lg, fontWeight: '700' },
    profileStatLabel: { color: 'rgba(255,255,255,0.6)', fontSize: FontSize.xs, marginTop: 2 },
    profileStatDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.15)' },
    menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.md },
    menuIcon: { width: 40, height: 40, borderRadius: BorderRadius.md, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
    menuContent: { flex: 1 },
    menuLabel: { fontSize: FontSize.md, fontWeight: '600' },
    menuSub: { fontSize: FontSize.sm, marginTop: 1 },
    menuDivider: { height: 1 },
    toggle: { width: 44, height: 26, borderRadius: 13, justifyContent: 'center' },
    toggleKnob: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFF' },
    version: { textAlign: 'center', fontSize: FontSize.sm, marginTop: Spacing.lg },
});

export default ProfileScreen;
