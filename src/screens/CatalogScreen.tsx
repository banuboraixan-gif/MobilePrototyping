import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Clothing', 'Electronics', 'Accessories', 'Shoes'];

export default function CatalogScreen({ navigation }: any) {
  const [category, setCategory] = useState('All');
  const { count } = useCart();

  const filtered = products.filter(product =>
    category === 'All' || product.category === category
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Catalog</Text>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search-outline" size={25} color={COLORS.text} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
            <Ionicons name="bag-outline" size={25} color={COLORS.text} />
            {count > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{count}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>Discover new products</Text>
          <Text style={styles.bannerText}>Find your favourite items</Text>
        </View>
        <Ionicons name="bag-handle-outline" size={65} color={COLORS.primary} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={[styles.category, category === item && styles.active]}
            onPress={() => setCategory(item)}
          >
            <Text style={[
              styles.categoryText,
              category === item && { color: COLORS.white }
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.heading}>Popular products</Text>

      <View style={styles.grid}>
        {filtered.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={() => navigation.navigate('ProductDetails', { product })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, paddingTop: 45 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  title: { fontSize: 30, fontWeight: 'bold', color: COLORS.text },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  badge: { position: 'absolute', right: -8, top: -7, backgroundColor: COLORS.primary, borderRadius: 10, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: COLORS.white, fontSize: 10 },
  banner: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.secondary, padding: 22, borderRadius: 14, marginBottom: 25 },
  bannerTitle: { fontSize: 23, fontWeight: 'bold', color: COLORS.text },
  bannerText: { fontSize: 13, color: COLORS.textSecondary, marginTop: 10 },
  categories: { gap: 10, paddingBottom: 20 },
  category: { paddingHorizontal: 17, paddingVertical: 11, borderRadius: 20, backgroundColor: COLORS.surface },
  active: { backgroundColor: COLORS.primary },
  categoryText: { color: COLORS.text, fontSize: 13, fontWeight: '500' },
  heading: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginVertical: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
