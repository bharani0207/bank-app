import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { BorderRadius, FontSize, Spacing } from '../constants/theme';

const ChipSelector = ({ options, selected, onSelect, label, multi = false }) => {
    const { colors } = useTheme();

    const handleSelect = (id) => {
        if (multi) {
            const arr = Array.isArray(selected) ? selected : [];
            if (arr.includes(id)) {
                onSelect(arr.filter(x => x !== id));
            } else {
                onSelect([...arr, id]);
            }
        } else {
            onSelect(id);
        }
    };

    const isSelected = (id) => {
        if (multi) return (Array.isArray(selected) ? selected : []).includes(id);
        return selected === id;
    };

    return (
        <View style={styles.wrapper}>
            {label && (
                <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
            )}
            <View style={styles.container}>
                {options.map((opt) => {
                    const active = isSelected(opt.id);
                    return (
                        <TouchableOpacity
                            key={opt.id}
                            onPress={() => handleSelect(opt.id)}
                            activeOpacity={0.7}
                            style={[
                                styles.chip,
                                {
                                    backgroundColor: active ? colors.primary : colors.glass,
                                    borderColor: active ? colors.primary : colors.glassBorder,
                                },
                            ]}
                        >
                            {opt.icon && (
                                <Ionicons
                                    name={opt.icon}
                                    size={16}
                                    color={active ? '#FFF' : opt.color || colors.textSecondary}
                                    style={{ marginRight: 6 }}
                                />
                            )}
                            <Text
                                style={[
                                    styles.chipText,
                                    { color: active ? '#FFF' : colors.text },
                                ]}
                            >
                                {opt.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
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
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.lg,
        borderRadius: BorderRadius.pill,
        borderWidth: 1,
    },
    chipText: {
        fontSize: FontSize.sm,
        fontWeight: '600',
    },
});

export default ChipSelector;
