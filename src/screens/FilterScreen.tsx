import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

const categories = ['All', 'Clothing', 'Electronics', 'Accessories', 'Shoes'];
const prices = [25, 50, 100, 200];

export default function FilterScreen({ navigation }: any) {
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(200);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Filters" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Category</Text>

        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={styles.row}
            onPress={() => setCategory(item)}
          >
            <Text style={styles.label}>{item}</Text>
            <Ionicons
              name={category === item ? 'radio-button-on' : 'radio-button-off'}
              size={23}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}

        <Text style={styles.heading}>Maximum price</Text>

        <View style={styles.prices}>
          {prices.map(price => (
            <TouchableOpacity
              key={price}
              style={[styles.price, maxPrice === price && styles.selected]}
              onPress={() => setMaxPrice(price)}
            >
              <Text style={[
                styles.priceText,
                maxPrice === price && { color: COLORS.white }
              ]}>
                ${price}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.summary}>
          <Text style={styles.label}>Selected category: {category}</Text>
          <Text style={styles.label}>Maximum price: ${maxPrice}</Text>
        </View>

        <CustomButton
          title="Apply filters"
          onPress={() => navigation.navigate('Search', { category, maxPrice })}
        />

        <CustomButton
          title="Reset filters"
          outline
          onPress={() => {
            setCategory('All');
            setMaxPrice(200);
          }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24 },
  heading: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginTop: 15, marginBottom: 18 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { fontSize: 15, color: COLORS.text },
  prices: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  price: { paddingHorizontal: 20, paddingVertical: 14, borderRadius: 9, backgroundColor: COLORS.surface },
  selected: { backgroundColor: COLORS.primary },
  priceText: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  summary: { backgroundColor: COLORS.secondary, padding: 18, borderRadius: 10, gap: 10, marginVertical: 25 },
});
