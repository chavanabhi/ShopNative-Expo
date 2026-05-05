import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  TextInput,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import { RootState } from '../../store';
import {
  updateItemQuantity,
  removeItem,
  clearCart,
  CartItem,
} from '../../store/slices/cartSlice';
import Button from '../../components/Button';
// import { updateCartItemApi, removeCartItemApi, placeOrderApi } from '../../api/cartApi'; // 🔌 Uncomment when API ready


const CartScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  // ============================================
  // 🟢 MOCK — Saved addresses from Redux/local
  // ============================================
  // 🔌 REAL API — replace with: useSelector((state) => state.address.list)
  // ============================================
  const savedAddresses = useSelector(
    (state: RootState) => (state as any).address?.list ?? []
  );

  const [placingOrder, setPlacingOrder] = useState(false);

  // Address Modal state
  const [addressModalVisible, setAddressModalVisible] = useState(false);
  const [selectedSavedAddress, setSelectedSavedAddress] = useState<any>(null);
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [confirmedAddress, setConfirmedAddress] = useState<any>(null);

  // ✅ FIX: Draft state with useCallback — prevents keyboard dismissal on each keystroke
  const [addressDraft, setAddressDraft] = useState({
    name: '',
    phone: '',
    line1: '',
    city: '',
    pincode: '',
    state: '',
  });

  const updateDraft = useCallback((field: string, value: string) => {
    setAddressDraft(prev => ({ ...prev, [field]: value }));
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 9.99) : 0;
  const total = subtotal + shipping;

  const handleIncrement = (item: CartItem) => {
    // ============================================
    // 🟢 MOCK — Remove when API is ready
    // ============================================
    dispatch(updateItemQuantity({ id: item.id, quantity: item.quantity + 1 }));
    // ============================================
    // 🔌 REAL API — Uncomment when API is ready
    // ============================================
    // await updateCartItemApi(item.id, item.quantity + 1);
    // dispatch(updateItemQuantity({ id: item.id, quantity: item.quantity + 1 }));
    // ============================================
  };

  const handleDecrement = (item: CartItem) => {
    if (item.quantity === 1) {
      handleRemove(item);
      return;
    }
    // ============================================
    // 🟢 MOCK — Remove when API is ready
    // ============================================
    dispatch(updateItemQuantity({ id: item.id, quantity: item.quantity - 1 }));
    // ============================================
    // 🔌 REAL API — Uncomment when API is ready
    // ============================================
    // await updateCartItemApi(item.id, item.quantity - 1);
    // dispatch(updateItemQuantity({ id: item.id, quantity: item.quantity - 1 }));
    // ============================================
  };

  const handleRemove = (item: CartItem) => {
    Alert.alert(
      'Remove Item',
      `Remove "${item.title}" from cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            // ============================================
            // 🟢 MOCK — Remove when API is ready
            // ============================================
            dispatch(removeItem(item.id));
            // ============================================
            // 🔌 REAL API — Uncomment when API is ready
            // ============================================
            // await removeCartItemApi(item.id);
            // dispatch(removeItem(item.id));
            // ============================================
          },
        },
      ]
    );
  };

  const handleConfirmAddress = () => {
    if (selectedSavedAddress) {
      setConfirmedAddress(selectedSavedAddress);
      setAddressModalVisible(false);
    } else if (useNewAddress) {
      const { name, phone, line1, city, pincode, state } = addressDraft;
      if (!name || !phone || !line1 || !city || !pincode || !state) {
        Alert.alert('⚠️ Missing Fields', 'Please fill all required fields');
        return;
      }
      const newAddr = {
        id: Date.now().toString(),
        name, phone, line1, city, pincode, state,
      };
      setConfirmedAddress(newAddr);
      setAddressModalVisible(false);
    }
  };

  const getAddressLabel = () => {
    if (!confirmedAddress) return null;
    return `${confirmedAddress.name}, ${confirmedAddress.line1}, ${confirmedAddress.city}, ${confirmedAddress.state} - ${confirmedAddress.pincode}`;
  };

  const handleCheckout = () => {
    if (!confirmedAddress) {
      Alert.alert('⚠️ No Address', 'Please select or add a delivery address first.');
      return;
    }

    Alert.alert(
      '🛒 Confirm Order',
      `Deliver to:\n${getAddressLabel()}\n\nTotal: $${total.toFixed(2)}\n\nProceed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Place Order',
          onPress: () => {
            setPlacingOrder(true);
            try {
              // ============================================
              // 🟢 MOCK — Remove when API is ready
              // ============================================
              setTimeout(() => {
                dispatch(clearCart());
                setPlacingOrder(false);
                setConfirmedAddress(null);
                navigation.dispatch(CommonActions.navigate({ name: 'Orders' }));
              }, 1500);
              // ============================================
              // 🔌 REAL API — Uncomment when API is ready
              // ============================================
              // await placeOrderApi({ items: cartItems, address: confirmedAddress });
              // dispatch(clearCart());
              // setConfirmedAddress(null);
              // navigation.dispatch(CommonActions.navigate({ name: 'Orders' }));
              // ============================================
            } catch (error) {
              setPlacingOrder(false);
              Alert.alert('Error', 'Failed to place order. Please try again.');
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: item.image }}
        style={styles.itemImage}
        resizeMode="cover"
      />
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

        <View style={styles.itemActions}>
          <View style={styles.qtyControls}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => handleDecrement(item)}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => handleIncrement(item)}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.itemTotal}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => handleRemove(item)}
      >
        <Text style={styles.removeIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>🛒</Text>
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <Text style={styles.emptySubtitle}>
        Add products to your cart to see them here
      </Text>
      <Button
        title="Start Shopping"
        onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Home' }))}
        style={styles.shopBtn}
        fullWidth={false}
      />
    </View>
  );

  const renderFooter = () => {
    if (cartItems.length === 0) return null;
    return (
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Order Summary</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            Subtotal ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})
          </Text>
          <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Shipping</Text>
          <Text style={[styles.summaryValue, shipping === 0 && styles.freeShipping]}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </Text>
        </View>

        {shipping === 0 && subtotal > 0 && (
          <View style={styles.freeShippingBadge}>
            <Text style={styles.freeShippingText}>
              🎉 You qualify for free shipping!
            </Text>
          </View>
        )}

        {shipping > 0 && (
          <View style={styles.shippingHint}>
            <Text style={styles.shippingHintText}>
              💡 Add ${(100 - subtotal).toFixed(2)} more for free shipping
            </Text>
          </View>
        )}

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </View>

        {/* ============================================ */}
        {/* Delivery Address Section                     */}
        {/* ============================================ */}
        <View style={styles.addressSection}>
          <Text style={styles.addressSectionTitle}>📍 Delivery Address</Text>

          {confirmedAddress ? (
            // ✅ Show selected address with change option
            <View style={styles.confirmedAddressCard}>
              <View style={styles.confirmedAddressInfo}>
                <Text style={styles.confirmedAddressName}>
                  {confirmedAddress.name}
                </Text>
                <Text style={styles.confirmedAddressLine}>
                  {confirmedAddress.line1}
                </Text>
                <Text style={styles.confirmedAddressLine}>
                  {confirmedAddress.city}, {confirmedAddress.state} - {confirmedAddress.pincode}
                </Text>
                <Text style={styles.confirmedAddressPhone}>
                  📞 {confirmedAddress.phone}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.changeAddressBtn}
                onPress={() => setAddressModalVisible(true)}
              >
                <Text style={styles.changeAddressText}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // ✅ Prompt to select address
            <TouchableOpacity
              style={styles.selectAddressBtn}
              onPress={() => setAddressModalVisible(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.selectAddressIcon}>📍</Text>
              <Text style={styles.selectAddressText}>
                Select or Add Delivery Address
              </Text>
              <Text style={styles.selectAddressArrow}>›</Text>
            </TouchableOpacity>
          )}
        </View>

        <Button
          title={placingOrder ? 'Placing Order...' : `Checkout · $${total.toFixed(2)}`}
          onPress={handleCheckout}
          loading={placingOrder}
          style={styles.checkoutBtn}
        />

        <TouchableOpacity
          style={styles.clearCartBtn}
          onPress={() =>
            Alert.alert('Clear Cart', 'Remove all items from cart?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Clear',
                style: 'destructive',
                onPress: () => dispatch(clearCart()),
              },
            ])
          }
        >
          <Text style={styles.clearCartText}>Clear Cart</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        {cartItems.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{cartItems.length}</Text>
          </View>
        )}
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      {/* ============================================ */}
      {/* Address Selection Modal                      */}
      {/* ============================================ */}
      <Modal
        visible={addressModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setAddressModalVisible(false)}
      >
        {/* ✅ FIX: KeyboardAvoidingView as outermost wrapper stops keyboard dismissal */}
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.addressModalCard}>

              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Delivery Address</Text>
                <TouchableOpacity
                  onPress={() => setAddressModalVisible(false)}
                  style={styles.modalCloseBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={styles.modalCloseText}>✕</Text>
                </TouchableOpacity>
              </View>

              {/* ✅ keyboardShouldPersistTaps="handled" prevents keyboard close on scroll tap */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom: 32 }}
              >
                {/* Saved Addresses */}
                {savedAddresses.length > 0 && (
                  <View style={styles.savedAddressSection}>
                    <Text style={styles.sectionLabel}>📍 Saved Addresses</Text>
                    {savedAddresses.map((addr: any, index: number) => (
                      <TouchableOpacity
                        key={addr.id || index}
                        style={[
                          styles.savedAddressCard,
                          selectedSavedAddress?.id === addr.id &&
                            styles.savedAddressCardSelected,
                        ]}
                        onPress={() => {
                          setSelectedSavedAddress(addr);
                          setUseNewAddress(false);
                        }}
                        activeOpacity={0.7}
                      >
                        <View style={styles.savedAddressRadio}>
                          <View style={[
                            styles.radioOuter,
                            selectedSavedAddress?.id === addr.id &&
                              styles.radioOuterSelected,
                          ]}>
                            {selectedSavedAddress?.id === addr.id && (
                              <View style={styles.radioInner} />
                            )}
                          </View>
                        </View>
                        <View style={styles.savedAddressInfo}>
                          <Text style={styles.savedAddressName}>{addr.name}</Text>
                          <Text style={styles.savedAddressLine}>{addr.line1}</Text>
                          <Text style={styles.savedAddressLine}>
                            {addr.city}, {addr.state} - {addr.pincode}
                          </Text>
                          <Text style={styles.savedAddressPhone}>
                            📞 {addr.phone}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}

                    {/* OR divider */}
                    <View style={styles.orDivider}>
                      <View style={styles.orLine} />
                      <Text style={styles.orText}>OR</Text>
                      <View style={styles.orLine} />
                    </View>
                  </View>
                )}

                {/* Add New Address Toggle */}
                <TouchableOpacity
                  style={[
                    styles.newAddressToggle,
                    useNewAddress && styles.newAddressToggleActive,
                  ]}
                  onPress={() => {
                    setUseNewAddress(true);
                    setSelectedSavedAddress(null);
                  }}
                  activeOpacity={0.7}
                >
                  <View style={[
                    styles.radioOuter,
                    useNewAddress && styles.radioOuterSelected,
                  ]}>
                    {useNewAddress && <View style={styles.radioInner} />}
                  </View>
                  <Text style={[
                    styles.newAddressToggleText,
                    useNewAddress && styles.newAddressToggleTextActive,
                  ]}>
                    ➕ Add New Address
                  </Text>
                </TouchableOpacity>

                {/* ✅ New Address Form — keyboard stays open (useCallback + isolated state) */}
                {useNewAddress && (
                  <View style={styles.newAddressForm}>

                    <Text style={styles.inputLabel}>Full Name *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={addressDraft.name}
                      onChangeText={(t) => updateDraft('name', t)}
                      placeholder="Enter full name"
                      placeholderTextColor={COLORS.textMuted}
                      autoCapitalize="words"
                      returnKeyType="next"
                      blurOnSubmit={false}
                    />

                    <Text style={styles.inputLabel}>Phone Number *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={addressDraft.phone}
                      onChangeText={(t) => updateDraft('phone', t)}
                      placeholder="10-digit mobile number"
                      placeholderTextColor={COLORS.textMuted}
                      keyboardType="phone-pad"
                      returnKeyType="next"
                      blurOnSubmit={false}
                      maxLength={10}
                    />

                    <Text style={styles.inputLabel}>Address Line *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={addressDraft.line1}
                      onChangeText={(t) => updateDraft('line1', t)}
                      placeholder="House/Flat No., Street, Area"
                      placeholderTextColor={COLORS.textMuted}
                      autoCapitalize="words"
                      returnKeyType="next"
                      blurOnSubmit={false}
                    />

                    <View style={styles.inputRow}>
                      <View style={{ flex: 1, marginRight: 8 }}>
                        <Text style={styles.inputLabel}>City *</Text>
                        <TextInput
                          style={styles.formInput}
                          value={addressDraft.city}
                          onChangeText={(t) => updateDraft('city', t)}
                          placeholder="City"
                          placeholderTextColor={COLORS.textMuted}
                          autoCapitalize="words"
                          returnKeyType="next"
                          blurOnSubmit={false}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.inputLabel}>Pincode *</Text>
                        <TextInput
                          style={styles.formInput}
                          value={addressDraft.pincode}
                          onChangeText={(t) => updateDraft('pincode', t)}
                          placeholder="Pincode"
                          placeholderTextColor={COLORS.textMuted}
                          keyboardType="number-pad"
                          returnKeyType="next"
                          blurOnSubmit={false}
                          maxLength={6}
                        />
                      </View>
                    </View>

                    <Text style={styles.inputLabel}>State *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={addressDraft.state}
                      onChangeText={(t) => updateDraft('state', t)}
                      placeholder="State"
                      placeholderTextColor={COLORS.textMuted}
                      autoCapitalize="words"
                      returnKeyType="done"
                    />
                  </View>
                )}

                {/* Confirm Button */}
                <TouchableOpacity
                  style={[
                    styles.confirmAddressBtn,
                    (!selectedSavedAddress && !useNewAddress) &&
                      styles.confirmAddressBtnDisabled,
                  ]}
                  onPress={handleConfirmAddress}
                  disabled={!selectedSavedAddress && !useNewAddress}
                  activeOpacity={0.8}
                >
                  <Text style={styles.confirmAddressBtnText}>
                    ✅ Use This Address
                  </Text>
                </TouchableOpacity>

              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  countBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.skeleton,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    lineHeight: 18,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    minWidth: 24,
    textAlign: 'center',
  },
  itemTotal: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  removeBtn: {
    padding: 4,
    alignSelf: 'flex-start',
  },
  removeIcon: {
    fontSize: 18,
  },
  summary: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  freeShipping: {
    color: COLORS.success,
    fontWeight: '700',
  },
  freeShippingBadge: {
    backgroundColor: COLORS.successBg,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  freeShippingText: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '600',
    textAlign: 'center',
  },
  shippingHint: {
    backgroundColor: COLORS.infoBg,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  shippingHintText: {
    fontSize: 12,
    color: COLORS.info,
    fontWeight: '500',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
  // ── Address Section ──────────────────────────
  addressSection: {
    marginTop: 16,
    marginBottom: 4,
  },
  addressSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  selectAddressBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    backgroundColor: COLORS.background,
    gap: 8,
  },
  selectAddressIcon: { fontSize: 16 },
  selectAddressText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  selectAddressArrow: {
    fontSize: 20,
    color: COLORS.textMuted,
  },
  confirmedAddressCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    backgroundColor: COLORS.primaryLight,
  },
  confirmedAddressInfo: { flex: 1 },
  confirmedAddressName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  confirmedAddressLine: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 1,
  },
  confirmedAddressPhone: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  changeAddressBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    marginLeft: 8,
  },
  changeAddressText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  checkoutBtn: {
    marginTop: 16,
  },
  clearCartBtn: {
    alignItems: 'center',
    marginTop: 12,
    padding: 8,
  },
  clearCartText: {
    fontSize: 13,
    color: COLORS.error,
    fontWeight: '600',
  },
  // ── Empty State ──────────────────────────────
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 32,
  },
  shopBtn: { paddingHorizontal: 32 },
  // ── Address Modal ────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  addressModalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '700',
  },
  savedAddressSection: { marginBottom: 4 },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  savedAddressCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: 10,
    backgroundColor: COLORS.background,
  },
  savedAddressCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  savedAddressRadio: {
    marginRight: 12,
    paddingTop: 2,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  savedAddressInfo: { flex: 1 },
  savedAddressName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  savedAddressLine: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 1,
  },
  savedAddressPhone: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  orText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  newAddressToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: 14,
    gap: 10,
  },
  newAddressToggleActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  newAddressToggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  newAddressToggleTextActive: {
    color: COLORS.primary,
  },
  newAddressForm: { marginTop: 4 },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  formInput: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
  },
  confirmAddressBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  confirmAddressBtnDisabled: {
    opacity: 0.4,
  },
  confirmAddressBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default CartScreen;