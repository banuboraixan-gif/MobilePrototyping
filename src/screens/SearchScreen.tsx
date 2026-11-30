import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { products } from '../data/products';
import CustomInput from '../components/CustomInput';
import ProductCard from '../components/ProductCard';
import ScreenHeader from '../components/ScreenHeader';

export default function SearchScreen({ navigation, route }: any) {
  const [search, setSearch] = useState('');
  const category = route.params?.category || 'All';
  const maxPrice = route.params?.maxPrice || 1000;

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || product.category === category) &&
    product.price <= maxPrice
  );

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Search"
        onBack={() => navigation.goBack()}
        rightIcon="options-outline"
        onRightPress={() => navigation.navigate('Filter')}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <CustomInput
          placeholder="Search products..."
          value={search}
          onChangeText={setSearch}
        />

        <Text style={styles.heading}>Popular searches</Text>

        <View style={styles.tags}>
          {['T-Shirt', 'Hoodie', 'Headphones', 'Watch', 'Sneakers'].map(item => (
            <TouchableOpacity
              key={item}
              style={styles.tag}
              onPress={() => setSearch(item)}
            >
              <Text style={styles.tagText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}>{filtered.length} results found</Text>

        <View style={styles.grid}>
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => navigation.navigate('ProductDetails', { product })}
            />
          ))}
        </View>

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={60} color={COLORS.gray} />
            <Text style={styles.emptyTitle}>No results found</Text>
            <Text style={styles.description}>Try a different search.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  heading: { fontSize: 18, fontWeight: '600', color: COLORS.text, marginVertical: 18 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingHorizontal: 15, paddingVertical: 10, backgroundColor: COLORS.secondary, borderRadius: 20 },
  tagText: { color: COLORS.primary, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  empty: { alignItems: 'center', paddingVertical: 50 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginTop: 20 },
  description: { color: COLORS.textSecondary, marginTop: 10 },
});
