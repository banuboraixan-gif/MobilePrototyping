import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView , Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function ProfileScreen({ navigation }: any) {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const save = () => {
    if (!name.trim() || !email.includes('@')) {
      setError(true);
      setMessage('Please enter valid information.');
      return;
    }
    updateProfile(name, email);
    setError(false);
    setMessage('Profile updated successfully!');
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="My profile" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatar}>
          <Image source={require("../../assets/images/emma.jpg")} style={{ width: "100%", height: "100%", borderRadius: 100 }} resizeMode="cover" />
        </View>

        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <Text style={styles.heading}>Personal information</Text>

        <CustomInput label="Full name" value={name} onChangeText={setName} />
        <CustomInput label="Email address" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />

        <CustomButton title="Save changes" onPress={save} />

        {!!message && <Text style={[styles.message, { color: error ? COLORS.error : COLORS.success }]}>{message}</Text>}

        <CustomButton title="Settings" outline onPress={() => navigation.navigate('Settings')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24 },
  avatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: COLORS.placeholder, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginVertical: 25 },
  name: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  email: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginTop: 8 },
  heading: { fontSize: 19, fontWeight: '600', color: COLORS.text, marginTop: 35, marginBottom: 20 },
  message: { textAlign: 'center', marginVertical: 15 },
});

