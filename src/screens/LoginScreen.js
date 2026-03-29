import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import GlassInput from '../components/GlassInput';
import GradientButton from '../components/GradientButton';
import GlassCard from '../components/GlassCard';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const LoginScreen = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, signup } = useAuth();
    const { colors } = useTheme();

    // Animations
    const logoScale = useRef(new Animated.Value(0)).current;
    const formSlide = useRef(new Animated.Value(60)).current;
    const formOpacity = useRef(new Animated.Value(0)).current;
    const orb1Anim = useRef(new Animated.Value(0)).current;
    const orb2Anim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Floating orbs animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(orb1Anim, { toValue: 1, duration: 4000, useNativeDriver: true }),
                Animated.timing(orb1Anim, { toValue: 0, duration: 4000, useNativeDriver: true }),
            ])
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(orb2Anim, { toValue: 1, duration: 3000, useNativeDriver: true }),
                Animated.timing(orb2Anim, { toValue: 0, duration: 3000, useNativeDriver: true }),
            ])
        ).start();

        // Entry animation
        Animated.parallel([
            Animated.spring(logoScale, {
                toValue: 1,
                useNativeDriver: true,
                speed: 6,
                bounciness: 12,
            }),
            Animated.timing(formSlide, {
                toValue: 0,
                duration: 600,
                delay: 300,
                useNativeDriver: true,
            }),
            Animated.timing(formOpacity, {
                toValue: 1,
                duration: 600,
                delay: 300,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handleSubmit = async () => {
        setError('');
        if (!email.trim() || !password.trim()) {
            setError('Please fill in all fields');
            return;
        }
        if (!isLogin && !name.trim()) {
            setError('Please enter your name');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            if (isLogin) {
                await login(email.trim(), password);
            } else {
                await signup(name.trim(), email.trim(), password);
            }
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
    };

    const orb1TranslateY = orb1Anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -30],
    });
    const orb2TranslateX = orb2Anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 25],
    });

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={colors.statusBar} />

            {/* Animated background orbs */}
            <Animated.View
                style={[
                    styles.orb,
                    styles.orb1,
                    {
                        backgroundColor: colors.primary + '30',
                        transform: [{ translateY: orb1TranslateY }],
                    },
                ]}
            />
            <Animated.View
                style={[
                    styles.orb,
                    styles.orb2,
                    {
                        backgroundColor: colors.secondary + '20',
                        transform: [{ translateX: orb2TranslateX }],
                    },
                ]}
            />
            <Animated.View
                style={[
                    styles.orb,
                    styles.orb3,
                    { backgroundColor: colors.accent + '15' },
                ]}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Logo */}
                    <Animated.View
                        style={[styles.logoContainer, { transform: [{ scale: logoScale }] }]}
                    >
                        <LinearGradient
                            colors={colors.primaryGradient}
                            style={styles.logoGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Ionicons name="wallet" size={40} color="#FFFFFF" />
                        </LinearGradient>
                        <Text style={[styles.appName, { color: colors.text }]}>TransactPro</Text>
                        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
                            Smart Financial Tracking
                        </Text>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View
                        style={{
                            transform: [{ translateY: formSlide }],
                            opacity: formOpacity,
                        }}
                    >
                        <GlassCard intensity="heavy" style={styles.formCard}>
                            <Text style={[styles.formTitle, { color: colors.text }]}>
                                {isLogin ? 'Welcome Back' : 'Create Account'}
                            </Text>
                            <Text style={[styles.formSubtitle, { color: colors.textSecondary }]}>
                                {isLogin
                                    ? 'Sign in to manage your finances'
                                    : 'Start tracking your transactions'}
                            </Text>

                            {!isLogin && (
                                <GlassInput
                                    label="Full Name"
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="John Doe"
                                    icon="person-outline"
                                />
                            )}

                            <GlassInput
                                label="Email Address"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="john@example.com"
                                icon="mail-outline"
                                keyboardType="email-address"
                            />

                            <GlassInput
                                label="Password"
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••••"
                                icon="lock-closed-outline"
                                secureTextEntry
                            />

                            {error ? (
                                <View style={[styles.errorContainer, { backgroundColor: colors.expenseLight }]}>
                                    <Ionicons name="alert-circle" size={16} color={colors.danger} />
                                    <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
                                </View>
                            ) : null}

                            <GradientButton
                                title={isLogin ? 'Sign In' : 'Create Account'}
                                onPress={handleSubmit}
                                loading={loading}
                                size="lg"
                                fullWidth
                                style={{ marginTop: Spacing.lg }}
                            />

                            <View style={styles.toggleContainer}>
                                <Text style={[styles.toggleText, { color: colors.textSecondary }]}>
                                    {isLogin ? "Don't have an account? " : 'Already have an account? '}
                                </Text>
                                <Text
                                    onPress={toggleMode}
                                    style={[styles.toggleLink, { color: colors.primary }]}
                                >
                                    {isLogin ? 'Sign Up' : 'Sign In'}
                                </Text>
                            </View>
                        </GlassCard>

                        {/* Demo hint */}
                        <View style={styles.demoHint}>
                            <Ionicons name="information-circle" size={16} color={colors.textTertiary} />
                            <Text style={[styles.demoText, { color: colors.textTertiary }]}>
                                {' '}Create any account to explore with sample data
                            </Text>
                        </View>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: Spacing.xxl,
        paddingVertical: Spacing.huge,
    },
    orb: {
        position: 'absolute',
        borderRadius: 9999,
    },
    orb1: {
        width: 250,
        height: 250,
        top: -60,
        right: -80,
    },
    orb2: {
        width: 200,
        height: 200,
        bottom: 100,
        left: -60,
    },
    orb3: {
        width: 150,
        height: 150,
        top: height * 0.4,
        right: -30,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xxxl,
    },
    logoGradient: {
        width: 80,
        height: 80,
        borderRadius: BorderRadius.xxl,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    appName: {
        fontSize: FontSize.hero,
        fontWeight: '800',
        letterSpacing: -1,
    },
    tagline: {
        fontSize: FontSize.md,
        marginTop: Spacing.xs,
        letterSpacing: 1,
    },
    formCard: {
        // style overrides
    },
    formTitle: {
        fontSize: FontSize.xxl,
        fontWeight: '700',
        marginBottom: Spacing.xs,
    },
    formSubtitle: {
        fontSize: FontSize.md,
        marginBottom: Spacing.xxl,
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.sm,
    },
    errorText: {
        fontSize: FontSize.sm,
        marginLeft: Spacing.sm,
        flex: 1,
    },
    toggleContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.xl,
    },
    toggleText: {
        fontSize: FontSize.md,
    },
    toggleLink: {
        fontSize: FontSize.md,
        fontWeight: '700',
    },
    demoHint: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: Spacing.xl,
    },
    demoText: {
        fontSize: FontSize.sm,
    },
});

export default LoginScreen;
