import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Alert,
    Animated,
    Platform,
    KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useTransactions } from '../context/TransactionContext';
import { Categories, PaymentMethods, StatusTypes } from '../constants/theme';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';
import GlassInput from '../components/GlassInput';
import GlassCard from '../components/GlassCard';
import ChipSelector from '../components/ChipSelector';
import GradientButton from '../components/GradientButton';

const AddTransactionScreen = ({ navigation, route }) => {
    const editTxn = route?.params?.transaction;
    const isEditing = !!editTxn;

    const { colors } = useTheme();
    const { addTransaction, updateTransaction, deleteTransaction } = useTransactions();

    const [type, setType] = useState(editTxn?.type || 'expense');
    const [amount, setAmount] = useState(editTxn?.amount?.toString() || '');
    const [category, setCategory] = useState(editTxn?.category || '');
    const [paymentMethod, setPaymentMethod] = useState(editTxn?.paymentMethod || '');
    const [bankName, setBankName] = useState(editTxn?.bankName || '');
    const [notes, setNotes] = useState(editTxn?.notes || '');
    const [status, setStatus] = useState(editTxn?.status || 'success');
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    const validate = () => {
        const e = {};
        if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
            e.amount = 'Enter a valid amount';
        }
        if (!category) e.category = 'Select a category';
        if (!paymentMethod) e.paymentMethod = 'Select a payment method';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;
        setSaving(true);
        try {
            const data = {
                amount: parseFloat(amount),
                type,
                category,
                paymentMethod,
                bankName,
                notes,
                status,
                date: editTxn?.date || new Date().toISOString(),
            };

            if (isEditing) {
                await updateTransaction(editTxn.id, data);
            } else {
                await addTransaction(data);
            }
            navigation.goBack();
        } catch (e) {
            Alert.alert('Error', 'Failed to save transaction');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Transaction',
            'Are you sure you want to delete this transaction? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteTransaction(editTxn.id);
                        navigation.goBack();
                    },
                },
            ]
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={colors.statusBar} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={[styles.backBtn, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}
                >
                    <Ionicons name="arrow-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>
                    {isEditing ? 'Edit Transaction' : 'Add Transaction'}
                </Text>
                <View style={{ width: 44 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <Animated.View style={{ opacity: fadeAnim }}>
                        {/* Type Toggle */}
                        <View style={styles.typeToggle}>
                            <TouchableOpacity
                                style={[
                                    styles.typeBtn,
                                    type === 'income' && { backgroundColor: colors.incomeLight },
                                    { borderColor: type === 'income' ? colors.income : colors.glassBorder },
                                ]}
                                onPress={() => setType('income')}
                                activeOpacity={0.7}
                            >
                                <Ionicons
                                    name="arrow-down-circle"
                                    size={22}
                                    color={type === 'income' ? colors.income : colors.textTertiary}
                                />
                                <Text
                                    style={[
                                        styles.typeText,
                                        { color: type === 'income' ? colors.income : colors.textSecondary },
                                    ]}
                                >
                                    Income
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[
                                    styles.typeBtn,
                                    type === 'expense' && { backgroundColor: colors.expenseLight },
                                    { borderColor: type === 'expense' ? colors.expense : colors.glassBorder },
                                ]}
                                onPress={() => setType('expense')}
                                activeOpacity={0.7}
                            >
                                <Ionicons
                                    name="arrow-up-circle"
                                    size={22}
                                    color={type === 'expense' ? colors.expense : colors.textTertiary}
                                />
                                <Text
                                    style={[
                                        styles.typeText,
                                        { color: type === 'expense' ? colors.expense : colors.textSecondary },
                                    ]}
                                >
                                    Expense
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Amount */}
                        <GlassCard intensity="heavy" style={{ marginBottom: Spacing.xl }}>
                            <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>
                                AMOUNT
                            </Text>
                            <View style={styles.amountRow}>
                                <Text
                                    style={[
                                        styles.currencySymbol,
                                        { color: type === 'income' ? colors.income : colors.expense },
                                    ]}
                                >
                                    ₹
                                </Text>
                                <GlassInput
                                    value={amount}
                                    onChangeText={(t) => {
                                        setAmount(t);
                                        if (errors.amount) setErrors({ ...errors, amount: null });
                                    }}
                                    placeholder="0.00"
                                    keyboardType="decimal-pad"
                                    error={errors.amount}
                                />
                            </View>
                        </GlassCard>

                        {/* Category */}
                        <ChipSelector
                            label="Category"
                            options={Categories}
                            selected={category}
                            onSelect={(id) => {
                                setCategory(id);
                                if (errors.category) setErrors({ ...errors, category: null });
                            }}
                        />
                        {errors.category && (
                            <Text style={[styles.chipError, { color: colors.danger }]}>
                                {errors.category}
                            </Text>
                        )}

                        {/* Payment Method */}
                        <ChipSelector
                            label="Payment Method"
                            options={PaymentMethods}
                            selected={paymentMethod}
                            onSelect={(id) => {
                                setPaymentMethod(id);
                                if (errors.paymentMethod) setErrors({ ...errors, paymentMethod: null });
                            }}
                        />
                        {errors.paymentMethod && (
                            <Text style={[styles.chipError, { color: colors.danger }]}>
                                {errors.paymentMethod}
                            </Text>
                        )}

                        {/* Status */}
                        <ChipSelector
                            label="Status"
                            options={StatusTypes}
                            selected={status}
                            onSelect={setStatus}
                        />

                        {/* Bank Name */}
                        <GlassInput
                            label="Bank / Wallet Name"
                            value={bankName}
                            onChangeText={setBankName}
                            placeholder="e.g., HDFC, Google Pay"
                            icon="business-outline"
                        />

                        {/* Notes */}
                        <GlassInput
                            label="Notes (Optional)"
                            value={notes}
                            onChangeText={setNotes}
                            placeholder="Add a note..."
                            icon="document-text-outline"
                            multiline
                        />

                        {/* Save Button */}
                        <GradientButton
                            title={isEditing ? 'Update Transaction' : 'Add Transaction'}
                            onPress={handleSave}
                            loading={saving}
                            size="lg"
                            fullWidth
                            icon={<Ionicons name="checkmark-circle" size={20} color="#FFF" />}
                            style={{ marginTop: Spacing.lg }}
                        />

                        {/* Delete Button (edit mode) */}
                        {isEditing && (
                            <GradientButton
                                title="Delete Transaction"
                                onPress={handleDelete}
                                variant="danger"
                                size="md"
                                fullWidth
                                icon={<Ionicons name="trash" size={18} color="#FFF" />}
                                style={{ marginTop: Spacing.lg }}
                            />
                        )}

                        <View style={{ height: 40 }} />
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 56,
        paddingHorizontal: Spacing.xl,
        paddingBottom: Spacing.lg,
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: { fontSize: FontSize.xl, fontWeight: '700' },
    scrollContent: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xxxl },

    typeToggle: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.xl,
    },
    typeBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.lg,
        borderWidth: 1.5,
        gap: Spacing.sm,
    },
    typeText: { fontSize: FontSize.md, fontWeight: '700' },

    amountLabel: {
        fontSize: FontSize.sm,
        fontWeight: '600',
        letterSpacing: 1,
        marginBottom: Spacing.sm,
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    currencySymbol: {
        fontSize: FontSize.hero,
        fontWeight: '800',
        marginRight: Spacing.sm,
    },
    chipError: {
        fontSize: FontSize.xs,
        marginTop: -Spacing.md,
        marginBottom: Spacing.md,
        marginLeft: Spacing.xs,
    },
});

export default AddTransactionScreen;
