import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import ScreenHeader from '../components/ScreenHeader';

export default function CheckoutScreen({ navigation }: any) {
  const { user } = useAuth();
  const { total, clearCart, items } = useCart();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Cash');
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);

  const delivery = 5;

  const placeOrder = () => {
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (!name.trim() || phone.replace(/\D/g, '').length < 7 || !address.trim()) {
      setError('Please complete all delivery information.');
      return;
    }
    setError('');
    clearCart();
    setCompleted(true);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Checkout" onBack={() => navigation.goBack()} />

      {completed ? (
        <View style={styles.success}>
          <Ionicons name="checkmark-circle" size={110} color={COLORS.success} />
          <Text style={styles.title}>Order accepted!</Text>
          <Text style={styles.description}>Your demo order has been placed successfully.</Text>
          <View style={{ width: '100%' }}>
            <CustomButton title="Continue shopping" onPress={() => navigation.navigate('Main', { screen: 'Catalog' })} />
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Delivery information</Text>

          <CustomInput label="Full name" value={name} onChangeText={setName} />
          <CustomInput label="Phone number" placeholder="+7 700 000 0000" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <CustomInput label="Delivery address" placeholder="Enter your address" value={address} onChangeText={setAddress} />

          <Text style={styles.heading}>Payment method</Text>

          {['Cash', 'Card (Demo)'].map(method => (
            <TouchableOpacity key={method} style={styles.payment} onPress={() => setPayment(method)}>
              <Ionicons name={method === 'Cash' ? 'cash-outline' : 'card-outline'} size={25} color={COLORS.primary} />
              <Text style={styles.label}>{method}</Text>
              <Ionicons name={payment === method ? 'radio-button-on' : 'radio-button-off'} size={23} color={COLORS.primary} />
            </TouchableOpacity>
          ))}

          <Text style={styles.heading}>Order summary</Text>

          <View style={styles.summary}>
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.label}>${total.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Delivery</Text>
              <Text style={styles.label}>${delivery.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.total}>Total</Text>
              <Text style={styles.total}>${(total + delivery).toFixed(2)}</Text>
            </View>
          </View>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <CustomButton title="Place order" onPress={placeOrder} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24 },
  heading: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginVertical: 20 },
  payment: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 17, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, marginBottom: 12 },
  label: { flex: 1, fontSize: 15, color: COLORS.text },
  summary: { backgroundColor: COLORS.surface, borderRadius: 12, padding: 18, marginBottom: 25 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 9 },
  total: { fontSize: 21, fontWeight: 'bold', color: COLORS.text },
  error: { color: COLORS.error, marginBottom: 12 },
  success: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  title: { fontSize: 29, fontWeight: 'bold', color: COLORS.text, marginTop: 25 },
  description: { textAlign: 'center', color: COLORS.textSecondary, lineHeight: 23, marginVertical: 20 },
});
