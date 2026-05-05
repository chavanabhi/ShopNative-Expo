import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from '../constants/colors';

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

const SkeletonLoader = ({
  width = '100%',
  height = 16,
  borderRadius = 8,
  style,
}: SkeletonLoaderProps) => {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width: width as any, height, borderRadius, opacity },
        style,
      ]}
    />
  );
};

// Product Card Skeleton
export const ProductCardSkeleton = () => (
  <View style={styles.cardSkeleton}>
    <SkeletonLoader height={140} borderRadius={12} />
    <SkeletonLoader height={14} width="80%" style={{ marginTop: 10 }} />
    <SkeletonLoader height={12} width="50%" style={{ marginTop: 6 }} />
    <SkeletonLoader height={20} width="40%" style={{ marginTop: 8 }} />
  </View>
);

// Order Card Skeleton
export const OrderCardSkeleton = () => (
  <View style={styles.orderSkeleton}>
    <View style={styles.orderSkeletonHeader}>
      <SkeletonLoader height={16} width="40%" />
      <SkeletonLoader height={24} width="25%" borderRadius={12} />
    </View>
    <View style={styles.orderSkeletonBody}>
      <SkeletonLoader width={60} height={60} borderRadius={10} />
      <View style={{ flex: 1, marginLeft: 12, gap: 8 }}>
        <SkeletonLoader height={14} width="80%" />
        <SkeletonLoader height={12} width="50%" />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: COLORS.skeleton,
  },
  cardSkeleton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    margin: 4,
  },
  orderSkeleton: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  orderSkeletonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  orderSkeletonBody: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SkeletonLoader;