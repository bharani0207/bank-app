import React, { useRef, useEffect } from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    Animated,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { BorderRadius, FontSize, Spacing } from '../constants/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const GradientButton = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    variant = 'primary', // primary, secondary, outline, danger
    size = 'md', // sm, md, lg
    icon,
    style,
    textStyle,
    fullWidth = false,
}) => {
    const { colors, isDark } = useTheme();
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();
    }, []);

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.96,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    const sizeStyles = {
        sm: { paddingVertical: 10, paddingHorizontal: 20, fontSize: FontSize.sm },
        md: { paddingVertical: 14, paddingHorizontal: 28, fontSize: FontSize.md },
        lg: { paddingVertical: 18, paddingHorizontal: 36, fontSize: FontSize.lg },
    };

    const getGradientColors = () => {
        if (disabled) return [colors.textTertiary, colors.textTertiary];
        switch (variant) {
            case 'secondary':
                return [colors.secondary, colors.secondary];
            case 'danger':
                return [colors.danger, '#FF4757'];
            case 'outline':
                return ['transparent', 'transparent'];
            default:
                return colors.primaryGradient;
        }
    };

    const getTextColor = () => {
        if (variant === 'outline') return colors.primary;
        return '#FFFFFF';
    };

    const s = sizeStyles[size];

    return (
        <AnimatedTouchable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={disabled || loading}
            activeOpacity={0.9}
            style={[
                {
                    transform: [{ scale: scaleAnim }],
                    opacity: fadeAnim,
                },
                fullWidth && { width: '100%' },
                style,
            ]}
        >
            <LinearGradient
                colors={getGradientColors()}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                    styles.button,
                    {
                        paddingVertical: s.paddingVertical,
                        paddingHorizontal: s.paddingHorizontal,
                    },
                    variant === 'outline' && {
                        borderWidth: 1.5,
                        borderColor: colors.primary,
                    },
                    disabled && styles.disabled,
                ]}
            >
                {loading ? (
                    <ActivityIndicator color={getTextColor()} size="small" />
                ) : (
                    <>
                        {icon}
                        <Text
                            style={[
                                styles.text,
                                { fontSize: s.fontSize, color: getTextColor() },
                                icon && { marginLeft: 8 },
                                textStyle,
                            ]}
                        >
                            {title}
                        </Text>
                    </>
                )}
            </LinearGradient>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: BorderRadius.lg,
    },
    text: {
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    disabled: {
        opacity: 0.5,
    },
});

export default GradientButton;
