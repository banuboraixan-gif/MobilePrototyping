import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { productImages } from '../data/productImages';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function CartScreen({ navigation }: any) {
  const { items, total, updateQuantity, removeFromCart } = useCart();

  return (
    <View style={styles.container}>
      <ScreenHeader title="My cart" onBack={() => navigation.goBack()} />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={90} color={COLORS.primary} />
          <Text style={styles.title}>Your cart is empty</Text>
          <Text style={styles.description}>Add products to start shopping.</Text>
          <View style={{ width: '100%' }}>
            <CustomButton title="Explore products" onPress={() => navigation.navigate('Main', { screen: 'Catalog' })} />
          </View>
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.content}>
            {items.map(item => (
              <View key={item.product.id} style={styles.card}>
                <View style={styles.image}>
                  <Image source={productImages[item.product.name]} style={{ width: "100%", height: "100%", borderRadius: 10 }} resizeMode="cover" />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.product.name}</Text>
                  <Text style={styles.description}>{item.product.category}</Text>
                  <Text style={styles.price}>${(item.product.price * item.quantity).toFixed(2)}</Text>

                  <View style={styles.counter}>
                    <TouchableOpacity style={styles.counterButton} onPress={() => updateQuantity(item.product.id, item.quantity - 1)}>
                      <Ionicons name="remove" size={20} color={COLORS.primary} />
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity style={styles.counterButton} onPress={() => updateQuantity(item.product.id, item.quantity + 1)}>
                      <Ionicons name="add" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity onPress={() => removeFromCart(item.product.id)}>
                  <Ionicons name="trash-outline" size={23} color={COLORS.error} />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.total}>Total</Text>
              <Text style={styles.total}>${total.toFixed(2)}</Text>
            </View>
            <CustomButton title="Checkout" onPress={() => navigation.navigate('Checkout')} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, backgroundColor: COLORS.surface, borderRadius: 12, marginBottom: 15 },
  image: { width: 85, height: 100, backgroundColor: COLORS.placeholder, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  description: { fontSize: 13, color: COLORS.textSecondary, marginVertical: 7 },
  price: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 10 },
  counterButton: { width: 30, height: 30, borderRadius: 7, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center' },
  quantity: { fontSize: 16, color: COLORS.text },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: COLORS.border },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  total: { fontSize: 23, fontWeight: 'bold', color: COLORS.text },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  title: { fontSize: 25, fontWeight: 'bold', color: COLORS.text, marginTop: 25 },
});

