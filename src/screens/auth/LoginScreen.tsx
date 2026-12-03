import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { screenImages } from '../../data/screenImages';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = () => {
    if (!email.includes('@') || password.length < 6) {
      setError('Enter a valid email and password.');
      return;
    }
    setError('');
    login(email, password);
    navigation.replace('Main');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.image}>
        <Image source={screenImages.login} style={{ width: "100%", height: "100%", borderRadius: 10 }} resizeMode="cover" />
      </View>

      <Text style={styles.title}>Welcome!</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>

      <CustomInput
        placeholder="Email address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        password
      />

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.link}>Forgot password?</Text>
      </TouchableOpacity>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <CustomButton title="Login" onPress={handleLogin} />

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.register}>
          Don't have an account? Sign up
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 45,
    backgroundColor: COLORS.white,
  },
  image: {
    height: 220,
    borderRadius: 10,
    backgroundColor: COLORS.placeholder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },
  link: {
    color: COLORS.primary,
    fontSize: 13,
    marginBottom: 15,
  },
  register: {
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 20,
    fontSize: 13,
  },
  error: {
    color: COLORS.error,
    marginBottom: 10,
  },
});

