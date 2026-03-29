import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';

const EmptyState = ({ icon = 'receipt-outline', title, subtitle }) => {
    const { colors } = useTheme();
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                speed: 8,
                bounciness: 12,
            }),
            Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.iconWrap,
                    {
                        backgroundColor: colors.glass,
                        borderColor: colors.glassBorder,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <Ionicons name={icon} size={48} color={colors.primary} />
            </Animated.View>
            <Animated.Text style={[styles.title, { color: colors.text, opacity: fadeAnim }]}>
                {title || 'No Transactions Yet'}
            </Animated.Text>
            <Animated.Text
                style={[styles.subtitle, { color: colors.textSecondary, opacity: fadeAnim }]}
            >
                {subtitle || 'Tap + to add your first transaction'}
            </Animated.Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.xxxl,
        paddingVertical: 60,
    },
    iconWrap: {
        width: 100,
        height: 100,
        borderRadius: BorderRadius.xxl,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    title: {
        fontSize: FontSize.xl,
        fontWeight: '700',
        marginBottom: Spacing.sm,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: FontSize.md,
        textAlign: 'center',
        lineHeight: 22,
    },
});

export default EmptyState;
