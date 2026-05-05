import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { COLORS } from '../../constants/colors';
import { RootState } from '../../store';
import Button from '../../components/Button';
import { setCart } from '../../store/slices/cartSlice';
import { CartItem } from '../../store/slices/cartSlice';
// import { addToCartApi, fetchCartApi } from '../../api/cartApi'; // 🔌 Uncomment when API ready

const { width } = Dimensions.get('window');

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const product = useSelector(
    (state: RootState) => state.product.selectedProduct
  );
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorState}>
          <Text style={styles.errorIcon}>😕</Text>
          <Text style={styles.errorTitle}>Product not found</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.goBack}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 5;

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {

      // ============================================
      // 🟢 MOCK — Remove when API is ready
      // ============================================
      const existingItem = cartItems.find(
        (item) => item.productId === product.id
      );
      let updatedCart: CartItem[];
      if (existingItem) {
        updatedCart = cartItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: CartItem = {
          id: `cart_${product.id}_${Date.now()}`,
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity,
        };
        updatedCart = [...cartItems, newItem];
      }
      dispatch(setCart(updatedCart));
      // ============================================
      // 🔌 REAL API — Uncomment when API is ready
      // ============================================
      // await addToCartApi(product.id, quantity);
      // const updatedCart = await fetchCartApi();
      // dispatch(setCart(updatedCart));
      // ============================================

      Alert.alert(
        '✅ Added to Cart!',
        `${quantity} × ${product.title} added to your cart.`,
        [
          { text: 'Continue Shopping', style: 'cancel' },
          {
            text: 'View Cart',
            onPress: () => navigation.getParent()?.navigate('Cart'),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to add to cart. Please try again.');
    } finally {
      setAddingToCart(false);
    }
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Product Details
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
          />
          {isOutOfStock && (
            <View style={styles.outOfStockBadge}>
              <Text style={styles.outOfStockBadgeText}>Out of Stock</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>

          {isLowStock && (
            <View style={styles.stockBadge}>
              <Text style={styles.stockBadgeText}>
                🔥 Only {product.stock} left in stock!
              </Text>
            </View>
          )}

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <Text style={styles.perUnit}>per unit</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.descLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.divider} />

          {!isOutOfStock && (
            <View style={styles.quantitySection}>
              <Text style={styles.quantityLabel}>Quantity</Text>
              <View style={styles.quantityRow}>
                <TouchableOpacity
                  style={[
                    styles.qtyBtn,
                    quantity === 1 && styles.qtyBtnDisabled,
                  ]}
                  onPress={handleDecrement}
                  disabled={quantity === 1}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>

                <View style={styles.qtyValue}>
                  <Text style={styles.qtyValueText}>{quantity}</Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.qtyBtn,
                    quantity === product.stock && styles.qtyBtnDisabled,
                  ]}
                  onPress={handleIncrement}
                  disabled={quantity === product.stock}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>

                <View style={styles.totalPriceBox}>
                  <Text style={styles.totalPriceLabel}>Total</Text>
                  <Text style={styles.totalPrice}>${totalPrice}</Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomBar}>
        {isOutOfStock ? (
          <Button
            title="Out of Stock"
            onPress={() => {}}
            disabled
            variant="outline"
          />
        ) : (
          <Button
            title={`Add to Cart · $${totalPrice}`}
            onPress={handleAddToCart}
            loading={addingToCart}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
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
  headerTitle: {
    fontSize: 16, fontWeight: '700',
    color: COLORS.textPrimary, flex: 1, textAlign: 'center',
  },
  scrollContent: { paddingBottom: 100 },
  imageContainer: {
    width: width, height: width * 0.85,
    backgroundColor: COLORS.skeleton, position: 'relative',
  },
  image: { width: '100%', height: '100%' },
  outOfStockBadge: {
    position: 'absolute', top: 16, right: 16,
    backgroundColor: COLORS.error,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  outOfStockBadgeText: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  infoContainer: { padding: 20 },
  category: {
    fontSize: 12, fontWeight: '700', color: COLORS.primary,
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8,
  },
  title: {
    fontSize: 22, fontWeight: '800',
    color: COLORS.textPrimary, lineHeight: 30, marginBottom: 12,
  },
  stockBadge: {
    backgroundColor: COLORS.warningBg,
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 8, marginBottom: 12, alignSelf: 'flex-start',
  },
  stockBadgeText: { fontSize: 12, color: COLORS.warning, fontWeight: '600' },
  priceRow: {
    flexDirection: 'row', alignItems: 'baseline',
    gap: 8, marginBottom: 16,
  },
  price: { fontSize: 28, fontWeight: '800', color: COLORS.primary },
  perUnit: { fontSize: 13, color: COLORS.textMuted },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  descLabel: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  description: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 22 },
  quantitySection: { marginTop: 4 },
  quantityLabel: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: COLORS.primary,
  },
  qtyBtnDisabled: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border, opacity: 0.5,
  },
  qtyBtnText: { fontSize: 20, fontWeight: '700', color: COLORS.primary },
  qtyValue: {
    width: 52, height: 44, borderRadius: 12,
    backgroundColor: COLORS.background,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: COLORS.border,
  },
  qtyValueText: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  totalPriceBox: { flex: 1, alignItems: 'flex-end' },
  totalPriceLabel: { fontSize: 12, color: COLORS.textMuted },
  totalPrice: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 16, backgroundColor: COLORS.white,
    borderTopWidth: 1, borderTopColor: COLORS.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  errorState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorIcon: { fontSize: 48, marginBottom: 16 },
  errorTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  goBack: { fontSize: 15, color: COLORS.primary, fontWeight: '600' },
});

export default ProductDetailScreen;