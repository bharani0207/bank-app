import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { BorderRadius, FontSize, Spacing } from '../constants/theme';

const GlassInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    icon,
    keyboardType = 'default',
    secureTextEntry = false,
    error,
    multiline = false,
    editable = true,
}) => {
    const { colors } = useTheme();
    const [focused, setFocused] = useState(false);
    const borderAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(borderAnim, {
            toValue: focused ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [focused]);

    const borderColor = borderAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.glassBorder, colors.primary],
    });

    return (
        <View style={styles.wrapper}>
            {label && (
                <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
            )}
            <Animated.View
                style={[
                    styles.container,
                    {
                        backgroundColor: colors.glass,
                        borderColor: error ? colors.danger : borderColor,
                    },
                ]}
            >
                {icon && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color={focused ? colors.primary : colors.textTertiary}
                        style={styles.icon}
                    />
                )}
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textTertiary}
                    keyboardType={keyboardType}
                    secureTextEntry={secureTextEntry}
                    multiline={multiline}
                    editable={editable}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={[
                        styles.input,
                        {
                            color: colors.text,
                            minHeight: multiline ? 80 : 48,
                            textAlignVertical: multiline ? 'top' : 'center',
                        },
                    ]}
                />
            </Animated.View>
            {error && (
                <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: Spacing.lg,
    },
    label: {
        fontSize: FontSize.sm,
        fontWeight: '600',
        marginBottom: Spacing.sm,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderRadius: BorderRadius.lg,
        paddingHorizontal: Spacing.lg,
    },
    icon: {
        marginRight: Spacing.sm,
    },
    input: {
        flex: 1,
        fontSize: FontSize.md,
        fontWeight: '500',
        paddingVertical: Spacing.md,
    },
    error: {
        fontSize: FontSize.xs,
        marginTop: Spacing.xs,
        marginLeft: Spacing.xs,
    },
});

export default GlassInput;
