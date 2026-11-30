import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import ScreenHeader from '../../components/ScreenHeader';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleReset = () => {
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }

    setError('');
    navigation.navigate('Verification', {
      email,
      mode: 'reset',
    });
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />

      <View style={styles.content}>
        <View style={styles.icon}>
          <Ionicons name="lock-closed-outline" size={45} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Forgot password?</Text>

        <Text style={styles.subtitle}>
          Enter your email address to continue with the demo password recovery.
        </Text>

        <CustomInput
          label="Email address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton title="Send code" onPress={handleReset} />
        <CustomButton title="Back to login" outline onPress={() => navigation.navigate('Login')} />
      </View>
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
  icon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 35,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 30,
  },
  error: {
    color: COLORS.error,
    marginBottom: 10,
  },
});
