import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import { RootState } from '../../store';
import { setOrders, Order } from '../../store/slices/orderSlice';
// import { fetchMyOrdersApi } from '../../api/orderApi'; // 🔌 Uncomment when API ready

// ============================================
// 🟢 MOCK DATA — Remove when API is ready
// ============================================
const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    items: [
      {
        productId: '1',
        title: 'Wireless Noise-Cancelling Headphones',
        price: 299.99,
        quantity: 1,
        image: 'https://picsum.photos/seed/headphones/400/400',
      },
      {
        productId: '4',
        title: 'Smart Home Speaker',
        price: 89.99,
        quantity: 2,
        image: 'https://picsum.photos/seed/speaker/400/400',
      },
    ],
    totalAmount: 479.97,
    status: 'delivered',
    createdAt: '2026-04-28T10:30:00Z',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
  },
  {
    id: 'ORD-002',
    items: [
      {
        productId: '2',
        title: 'Running Shoes Pro',
        price: 129.99,
        quantity: 1,
        image: 'https://picsum.photos/seed/shoes/400/400',
      },
    ],
    totalAmount: 139.98,
    status: 'shipped',
    createdAt: '2026-05-01T14:00:00Z',
    address: '456 Park Avenue, Pune, Maharashtra 411001',
  },
  {
    id: 'ORD-003',
    items: [
      {
        productId: '6',
        title: 'Ergonomic Office Chair',
        price: 449.99,
        quantity: 1,
        image: 'https://picsum.photos/seed/chair/400/400',
      },
    ],
    totalAmount: 459.98,
    status: 'processing',
    createdAt: '2026-05-03T09:00:00Z',
    address: '789 Lake Road, Karad, Maharashtra 415110',
  },
  {
    id: 'ORD-004',
    items: [
      {
        productId: '8',
        title: 'Yoga Mat Premium',
        price: 49.99,
        quantity: 2,
        image: 'https://picsum.photos/seed/yoga/400/400',
      },
    ],
    totalAmount: 109.97,
    status: 'pending',
    createdAt: '2026-05-03T13:00:00Z',
    address: '321 Hill View, Satara, Maharashtra 415001',
  },
];
// ============================================

const STATUS_CONFIG: Record<
  Order['status'],
  { label: string; bg: string; color: string; icon: string }
> = {
  pending: {
    label: 'Pending',
    bg: COLORS.warningBg,
    color: COLORS.warning,
    icon: '⏳',
  },
  processing: {
    label: 'Processing',
    bg: COLORS.infoBg,
    color: COLORS.info,
    icon: '⚙️',
  },
  shipped: {
    label: 'Shipped',
    bg: '#EDE9FE',
    color: '#7C3AED',
    icon: '🚚',
  },
  delivered: {
    label: 'Delivered',
    bg: COLORS.successBg,
    color: COLORS.success,
    icon: '✅',
  },
  cancelled: {
    label: 'Cancelled',
    bg: COLORS.errorBg,
    color: COLORS.error,
    icon: '❌',
  },
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const OrdersScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const orders = useSelector((state: RootState) => state.order.orders);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    // ============================================
    // 🟢 MOCK — Remove when API is ready
    // ============================================
    dispatch(setOrders(MOCK_ORDERS));
    // ============================================
    // 🔌 REAL API — Uncomment when API is ready
    // ============================================
    // try {
    //   const data = await fetchMyOrdersApi();
    //   dispatch(setOrders(data));
    // } catch (error) {
    //   console.log('Failed to load orders', error);
    // }
    // ============================================
  };

  const renderOrderItem = ({ item: order }: { item: Order }) => {
    const status = STATUS_CONFIG[order.status];
    const firstItem = order.items[0];
    const extraCount = order.items.length - 1;

    return (
      <View style={styles.orderCard}>
        {/* Order Header */}
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>#{order.id}</Text>
            <Text style={styles.orderDate}>{formatDate(order.createdAt)}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={styles.statusIcon}>{status.icon}</Text>
            <Text style={[styles.statusText, { color: status.color }]}>
              {status.label}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Items Preview */}
        <View style={styles.itemsPreview}>
          <Image
            source={{ uri: firstItem.image }}
            style={styles.itemImage}
            resizeMode="cover"
          />
          <View style={styles.itemDetails}>
            <Text style={styles.itemTitle} numberOfLines={1}>
              {firstItem.title}
            </Text>
            <Text style={styles.itemQty}>
              Qty: {firstItem.quantity} · ${firstItem.price.toFixed(2)}
            </Text>
            {extraCount > 0 && (
              <Text style={styles.moreItems}>
                +{extraCount} more item{extraCount > 1 ? 's' : ''}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Order Footer */}
        <View style={styles.orderFooter}>
          <View>
            <Text style={styles.addressLabel}>📍 Delivery Address</Text>
            <Text style={styles.addressText} numberOfLines={1}>
              {order.address}
            </Text>
          </View>
          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>
              ${order.totalAmount.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyTitle}>No orders yet</Text>
      <Text style={styles.emptySubtitle}>
        Your order history will appear here once you place an order
      </Text>
      <TouchableOpacity
        style={styles.shopNowBtn}
        onPress={() => (navigation as any).navigate('Home')}
      >
        <Text style={styles.shopNowText}>Start Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        {orders.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{orders.length}</Text>
          </View>
        )}
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  orderDate: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  statusIcon: {
    fontSize: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  itemsPreview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: COLORS.skeleton,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  itemQty: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  moreItems: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  addressLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  addressText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    maxWidth: 200,
  },
  totalBox: {
    alignItems: 'flex-end',
  },
  totalLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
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
    lineHeight: 20,
  },
  shopNowBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  shopNowText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default OrdersScreen;