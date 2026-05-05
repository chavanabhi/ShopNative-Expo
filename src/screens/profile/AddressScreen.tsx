import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import Button from '../../components/Button';

interface Address {
  id: string;
  label: string;
  fullAddress: string;
  isDefault: boolean;
}

const AddressScreen = () => {
  const navigation = useNavigation();

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      label: 'Home',
      fullAddress: '123 Main Street, Mumbai, Maharashtra 400001',
      isDefault: true,
    },
    {
      id: '2',
      label: 'Office',
      fullAddress: '456 Business Park, Pune, Maharashtra 411001',
      isDefault: false,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [labelError, setLabelError] = useState('');
  const [addressError, setAddressError] = useState('');

  const handleAddAddress = () => {
    let valid = true;
    if (label.trim().length < 2) {
      setLabelError('Label must be at least 2 characters');
      valid = false;
    } else setLabelError('');

    if (fullAddress.trim().length < 10) {
      setAddressError('Please enter a complete address');
      valid = false;
    } else setAddressError('');

    if (!valid) return;

    const newAddress: Address = {
      id: Date.now().toString(),
      label: label.trim(),
      fullAddress: fullAddress.trim(),
      isDefault: addresses.length === 0,
    };

    setAddresses([...addresses, newAddress]);
    setLabel('');
    setFullAddress('');
    setShowForm(false);
    Alert.alert('✅ Address Added', 'New address saved successfully!');
  };

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    );
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Address', 'Remove this address?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          setAddresses(addresses.filter((addr) => addr.id !== id)),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Addresses</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Address List */}
          {addresses.map((addr) => (
            <View key={addr.id} style={styles.addressCard}>
              <View style={styles.addressTop}>
                <View style={styles.labelRow}>
                  <Text style={styles.addressLabel}>{addr.label}</Text>
                  {addr.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                  )}
                </View>
                <TouchableOpacity onPress={() => handleDelete(addr.id)}>
                  <Text style={styles.deleteIcon}>🗑️</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.addressText}>{addr.fullAddress}</Text>

              {!addr.isDefault && (
                <TouchableOpacity
                  style={styles.setDefaultBtn}
                  onPress={() => handleSetDefault(addr.id)}
                >
                  <Text style={styles.setDefaultText}>Set as Default</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}

          {/* Add New Address Form */}
          {showForm ? (
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>Add New Address</Text>

              <Text style={styles.inputLabel}>Label (e.g. Home, Office)</Text>
              <TextInput
                style={[styles.input, labelError ? styles.inputError : null]}
                value={label}
                onChangeText={(t) => {
                  setLabel(t);
                  if (t.trim().length >= 2) setLabelError('');
                }}
                placeholder="Home"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="words"
              />
              {labelError ? (
                <Text style={styles.errorText}>{labelError}</Text>
              ) : null}

              <Text style={styles.inputLabel}>Full Address</Text>
              <TextInput
                style={[
                  styles.input,
                  styles.multilineInput,
                  addressError ? styles.inputError : null,
                ]}
                value={fullAddress}
                onChangeText={(t) => {
                  setFullAddress(t);
                  if (t.trim().length >= 10) setAddressError('');
                }}
                placeholder="Street, City, State, PIN"
                placeholderTextColor={COLORS.textMuted}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
              {addressError ? (
                <Text style={styles.errorText}>{addressError}</Text>
              ) : null}

              <View style={styles.formButtons}>
                <Button
                  title="Save Address"
                  onPress={handleAddAddress}
                  style={{ flex: 1 }}
                />
                <TouchableOpacity
                  style={styles.cancelFormBtn}
                  onPress={() => {
                    setShowForm(false);
                    setLabel('');
                    setFullAddress('');
                    setLabelError('');
                    setAddressError('');
                  }}
                >
                  <Text style={styles.cancelFormText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => setShowForm(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.addBtnIcon}>＋</Text>
              <Text style={styles.addBtnText}>Add New Address</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.background,
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { fontSize: 20, color: COLORS.textPrimary, fontWeight: '600' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { padding: 16, paddingBottom: 40 },
  addressCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  addressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  addressLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  defaultBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  defaultBadgeText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '700',
  },
  deleteIcon: { fontSize: 18 },
  addressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  setDefaultBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  setDefaultText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
    marginBottom: 12,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: { borderColor: COLORS.error, marginBottom: 4 },
  errorText: { fontSize: 12, color: COLORS.error, marginBottom: 10 },
  formButtons: { flexDirection: 'row', gap: 12, alignItems: 'center', marginTop: 4 },
  cancelFormBtn: { padding: 14 },
  cancelFormText: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '600' },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    gap: 8,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  addBtnIcon: { fontSize: 20, color: COLORS.primary, fontWeight: '700' },
  addBtnText: { fontSize: 15, color: COLORS.primary, fontWeight: '700' },
});

export default AddressScreen;