import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { BorderRadius } from '../constants/theme';

const GlassCard = ({
    children,
    style,
    gradientColors,
    borderColor,
    intensity = 'medium',
    noPadding = false,
}) => {
    const { colors, isDark } = useTheme();

    const opacityMap = {
        light: isDark ? 0.08 : 0.4,
        medium: isDark ? 0.15 : 0.6,
        heavy: isDark ? 0.25 : 0.8,
    };

    const bgOpacity = opacityMap[intensity] || opacityMap.medium;

    const defaultGradient = isDark
        ? [`rgba(30, 30, 60, ${bgOpacity})`, `rgba(40, 40, 80, ${bgOpacity * 0.8})`]
        : [`rgba(255, 255, 255, ${bgOpacity})`, `rgba(240, 240, 255, ${bgOpacity * 0.9})`];

    return (
        <View
            style={[
                styles.container,
                {
                    borderColor: borderColor || colors.glassBorder,
                    shadowColor: colors.shadow,
                },
                style,
            ]}
        >
            <LinearGradient
                colors={gradientColors || defaultGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradient, noPadding ? {} : styles.padding]}
            >
                {children}
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        overflow: 'hidden',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 4,
    },
    gradient: {
        borderRadius: BorderRadius.xl - 1,
    },
    padding: {
        padding: 16,
    },
});

export default GlassCard;
