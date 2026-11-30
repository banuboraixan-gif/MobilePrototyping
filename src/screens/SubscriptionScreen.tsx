import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

const plans = [
  { name: 'Free', price: '$0', description: 'Basic features for everyone' },
  { name: 'Monthly', price: '$9.99', description: 'Full access for one month' },
  { name: 'Yearly', price: '$79.99', description: 'Save more with annual access' },
];

export default function SubscriptionScreen({ navigation }: any) {
  const [selected, setSelected] = useState('Monthly');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Subscription" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.image}>
          <Ionicons name="diamond-outline" size={65} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Choose your plan</Text>
        <Text style={styles.subtitle}>Unlock all features and create amazing projects.</Text>

        {plans.map(plan => (
          <TouchableOpacity
            key={plan.name}
            onPress={() => { setSelected(plan.name); setConfirmed(false); }}
            style={[styles.plan, selected === plan.name && styles.selected]}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{plan.name}</Text>
              <Text style={styles.description}>{plan.description}</Text>
              <Text style={styles.price}>{plan.price}</Text>
            </View>
            <Ionicons
              name={selected === plan.name ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}

        <CustomButton title="Continue" onPress={() => setConfirmed(true)} />

        {confirmed && (
          <Text style={styles.success}>Demo plan selected: {selected}</Text>
        )}

        <CustomButton title="Back" outline onPress={() => navigation.goBack()} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24 },
  image: { height: 140, borderRadius: 12, backgroundColor: COLORS.placeholder, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginVertical: 15, lineHeight: 22 },
  plan: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 18, marginBottom: 12 },
  selected: { borderColor: COLORS.primary, backgroundColor: COLORS.secondary },
  name: { fontSize: 17, fontWeight: '600', color: COLORS.text },
  description: { fontSize: 12, color: COLORS.textSecondary, marginVertical: 6 },
  price: { fontSize: 23, fontWeight: 'bold', color: COLORS.primary },
  success: { color: COLORS.success, textAlign: 'center', marginVertical: 15 },
});
