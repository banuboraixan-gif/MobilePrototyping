import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';

export default function VerificationScreen({ navigation, route }: any) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const email = route.params?.email || '';
  const name = route.params?.name || 'User';

  const verify = () => {
    if (code !== '1234') {
      setError('Incorrect confirmation code.');
      return;
    }

    if (route.params?.mode === 'reset') {
      navigation.navigate('Login');
    } else {
      register(name, email, '');
      navigation.replace('Main');
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />

      <View style={styles.content}>
        <Text style={styles.title}>Enter confirmation code</Text>
        <Text style={styles.subtitle}>
          Enter the demo confirmation code for {email}
        </Text>

        <TextInput
          value={code}
          onChangeText={value => setCode(value.replace(/[^0-9]/g, '').slice(0, 4))}
          keyboardType="number-pad"
          maxLength={4}
          style={styles.input}
          placeholder="0000"
          placeholderTextColor={COLORS.gray}
        />

        <Text style={styles.demo}>Demo code: 1234</Text>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <TouchableOpacity onPress={() => { setCode(''); setError(''); }}>
          <Text style={styles.link}>Resend demo code</Text>
        </TouchableOpacity>

        <CustomButton title="Continue" onPress={verify} />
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
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 18,
    fontSize: 30,
    letterSpacing: 15,
    textAlign: 'center',
    color: COLORS.text,
    marginVertical: 15,
  },
  demo: {
    textAlign: 'center',
    color: COLORS.gray,
    marginBottom: 15,
  },
  link: {
    color: COLORS.primary,
    textAlign: 'center',
    marginVertical: 20,
  },
  error: {
    color: COLORS.error,
    textAlign: 'center',
  },
});
