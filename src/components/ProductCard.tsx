import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { productImages } from '../data/productImages';
import { COLORS } from '../theme/colors';
import { Product } from '../types';

interface Props {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.image}>
        <Image source={productImages[product.name]} style={{ width: "100%", height: "100%", borderRadius: 10 }} resizeMode="cover" />
      </View>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 18,
    backgroundColor: COLORS.white,
  },
  image: {
    height: 145,
    backgroundColor: COLORS.placeholder,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 9,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  category: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 5,
  },
});

