import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { products } from '../data/products';
import { productImages } from '../data/productImages';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function ProductDetailsScreen({ navigation, route }: any) {
  const product = route.params?.product || products[0];
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Product details"
        onBack={() => navigation.goBack()}
        rightIcon="bag-outline"
        onRightPress={() => navigation.navigate('Cart')}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.image}>
          <Image source={productImages[product.name]} style={{ width: "100%", height: "100%", borderRadius: 15 }} resizeMode="contain" />

          <TouchableOpacity
            style={styles.favorite}
            onPress={() => setFavorite(!favorite)}
          >
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={25}
              color={favorite ? COLORS.error : COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>

        <View style={styles.rating}>
          {[1, 2, 3, 4, 5].map(item => (
            <Ionicons key={item} name="star" size={18} color={COLORS.warning} />
          ))}
          <Text style={styles.ratingText}>5.0 (Demo rating)</Text>
        </View>

        <Text style={styles.heading}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.quantityRow}>
          <Text style={styles.heading}>Quantity</Text>

          <View style={styles.counter}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => {
                setQuantity(prev => Math.max(1, prev - 1));
                setAdded(false);
              }}
            >
              <Ionicons name="remove" size={23} color={COLORS.primary} />
            </TouchableOpacity>

            <Text style={styles.quantity}>{quantity}</Text>

            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => {
                setQuantity(prev => prev + 1);
                setAdded(false);
              }}
            >
              <Ionicons name="add" size={23} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.total}>
          Total: ${(product.price * quantity).toFixed(2)}
        </Text>

        <CustomButton title="Add to cart" onPress={handleAdd} />

        {added && (
          <Text style={styles.success}>Successfully added to cart!</Text>
        )}

        <CustomButton
          title="View cart"
          outline
          onPress={() => navigation.navigate('Cart')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  image: { height: 280, backgroundColor: COLORS.placeholder, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 25 },
  favorite: { position: 'absolute', right: 15, top: 15, width: 45, height: 45, borderRadius: 25, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  category: { fontSize: 14, color: COLORS.gray },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginVertical: 10 },
  price: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 20 },
  ratingText: { fontSize: 12, color: COLORS.gray, marginLeft: 7 },
  heading: { fontSize: 18, fontWeight: '600', color: COLORS.text, marginVertical: 12 },
  description: { fontSize: 15, color: COLORS.textSecondary, lineHeight: 24 },
  quantityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 25 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  counterButton: { width: 40, height: 40, borderRadius: 9, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center' },
  quantity: { fontSize: 19, fontWeight: '600', color: COLORS.text },
  total: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginBottom: 15 },
  success: { color: COLORS.success, textAlign: 'center', marginVertical: 12 },
});

