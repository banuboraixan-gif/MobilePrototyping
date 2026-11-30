import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ScreenHeader from '../../components/ScreenHeader';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = () => {
    if (!name.trim() || !email.includes('@') || password.length < 6) {
      setError('Please complete all fields correctly.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('Please accept the terms.');
      return;
    }
    setError('');
    navigation.navigate('Verification', { name, email, mode: 'register' });
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Sign up</Text>
        <Text style={styles.subtitle}>Create your account</Text>

        <CustomInput label="Full name" placeholder="Your name" value={name} onChangeText={setName} />
        <CustomInput label="Email" placeholder="Email address" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <CustomInput label="Password" placeholder="Password" value={password} onChangeText={setPassword} password />
        <CustomInput label="Confirm password" placeholder="Confirm password" value={confirm} onChangeText={setConfirm} password />

        <TouchableOpacity style={styles.terms} onPress={() => setAgreed(!agreed)}>
          <Ionicons
            name={agreed ? 'checkbox' : 'square-outline'}
            size={23}
            color={COLORS.primary}
          />
          <Text style={styles.termsText}>
            I agree to the Terms and Privacy Policy
          </Text>
        </TouchableOpacity>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton title="Sign up" onPress={handleRegister} />

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    marginTop: 8,
    marginBottom: 28,
  },
  terms: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 15,
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  link: {
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 20,
  },
  error: {
    color: COLORS.error,
    marginBottom: 10,
  },
});
