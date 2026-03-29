import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Categories, PaymentMethods } from '../constants/theme';
import { BorderRadius, FontSize, Spacing } from '../constants/theme';
import GlassCard from './GlassCard';

const TransactionCard = ({ transaction, onPress, onLongPress, index = 0 }) => {
    const { colors } = useTheme();
    const slideAnim = useRef(new Animated.Value(50)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 400,
                delay: index * 60,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                delay: index * 60,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const category = Categories.find(c => c.id === transaction.category) || Categories[5];
    const payment = PaymentMethods.find(p => p.id === transaction.paymentMethod) || PaymentMethods[0];
    const isIncome = transaction.type === 'income';
    const date = new Date(transaction.date);

    const statusColor =
        transaction.status === 'success'
            ? colors.success
            : transaction.status === 'pending'
                ? colors.warning
                : colors.danger;

    return (
        <Animated.View
            style={{
                transform: [{ translateY: slideAnim }],
                opacity: fadeAnim,
                marginBottom: Spacing.md,
            }}
        >
            <TouchableOpacity
                onPress={() => onPress?.(transaction)}
                onLongPress={() => onLongPress?.(transaction)}
                activeOpacity={0.85}
            >
                <GlassCard intensity="medium">
                    <View style={styles.row}>
                        {/* Category Icon */}
                        <View
                            style={[
                                styles.iconContainer,
                                { backgroundColor: category.color + '20' },
                            ]}
                        >
                            <Ionicons name={category.icon} size={22} color={category.color} />
                        </View>

                        {/* Details */}
                        <View style={styles.details}>
                            <Text style={[styles.title, { color: colors.text }]}>
                                {transaction.notes || category.label}
                            </Text>
                            <View style={styles.metaRow}>
                                <Ionicons name={payment.icon} size={12} color={colors.textTertiary} />
                                <Text style={[styles.meta, { color: colors.textTertiary }]}>
                                    {' '}{payment.label}
                                </Text>
                                <Text style={[styles.meta, { color: colors.textTertiary }]}> • </Text>
                                <Text style={[styles.meta, { color: colors.textTertiary }]}>
                                    {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                </Text>
                            </View>
                        </View>

                        {/* Amount */}
                        <View style={styles.amountContainer}>
                            <Text
                                style={[
                                    styles.amount,
                                    { color: isIncome ? colors.income : colors.expense },
                                ]}
                            >
                                {isIncome ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                            </Text>
                            <View style={styles.statusRow}>
                                <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                                <Text style={[styles.statusText, { color: statusColor }]}>
                                    {transaction.status}
                                </Text>
                            </View>
                        </View>
                    </View>
                </GlassCard>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    details: {
        flex: 1,
    },
    title: {
        fontSize: FontSize.md,
        fontWeight: '600',
        marginBottom: 3,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    meta: {
        fontSize: FontSize.xs,
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: FontSize.lg,
        fontWeight: '700',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 3,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 4,
    },
    statusText: {
        fontSize: FontSize.xs,
        fontWeight: '500',
        textTransform: 'capitalize',
    },
});

export default TransactionCard;
