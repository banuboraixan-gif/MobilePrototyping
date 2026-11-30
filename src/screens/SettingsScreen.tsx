import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function SettingsScreen({ navigation }: any) {
  const { logout } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const rows: { title: string; icon: keyof typeof Ionicons.glyphMap; route: string }[] = [
    { title: 'Personal information', icon: 'person-outline', route: 'Profile' },
    { title: 'Subscription', icon: 'diamond-outline', route: 'Subscription' },
    { title: 'My projects', icon: 'layers-outline', route: 'EmptyState' },
    { title: 'Feedback', icon: 'chatbox-outline', route: 'Feedback' },
  ];

  const handleLogout = () => {
    setShowLogout(false);
    logout();
    const root = navigation.getParent() || navigation;
    root.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Settings" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Account</Text>

        {rows.map(row => (
          <TouchableOpacity key={row.title} style={styles.row} onPress={() => navigation.navigate(row.route)}>
            <Ionicons name={row.icon} size={23} color={COLORS.primary} />
            <Text style={styles.label}>{row.title}</Text>
            <Ionicons name="chevron-forward" size={19} color={COLORS.gray} />
          </TouchableOpacity>
        ))}

        <Text style={styles.heading}>Preferences</Text>

        <View style={styles.row}>
          <Ionicons name="notifications-outline" size={23} color={COLORS.primary} />
          <Text style={styles.label}>Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: COLORS.primary }} />
        </View>

        <View style={styles.row}>
          <Ionicons name="mail-outline" size={23} color={COLORS.primary} />
          <Text style={styles.label}>Email updates</Text>
          <Switch value={emailUpdates} onValueChange={setEmailUpdates} trackColor={{ true: COLORS.primary }} />
        </View>

        <Text style={styles.heading}>About</Text>

        <View style={styles.row}>
          <Ionicons name="information-circle-outline" size={23} color={COLORS.primary} />
          <Text style={styles.label}>App version</Text>
          <Text style={{ color: COLORS.gray }}>1.0.0</Text>
        </View>

        <TouchableOpacity style={styles.logout} onPress={() => setShowLogout(true)}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.error} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showLogout} transparent animationType="fade" onRequestClose={() => setShowLogout(false)}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Ionicons name="log-out-outline" size={45} color={COLORS.primary} style={{ alignSelf: 'center' }} />
            <Text style={styles.modalTitle}>Log out?</Text>
            <Text style={styles.modalText}>Are you sure you want to log out of your account?</Text>
            <CustomButton title="Log out" onPress={handleLogout} />
            <CustomButton title="Cancel" outline onPress={() => setShowLogout(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  heading: { fontSize: 14, fontWeight: '600', color: COLORS.gray, marginTop: 20, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 17, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: 12 },
  label: { flex: 1, fontSize: 15, color: COLORS.text },
  logout: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 30, padding: 15, backgroundColor: '#FFF1F2', borderRadius: 10 },
  logoutText: { color: COLORS.error, fontSize: 16, fontWeight: '600' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center', padding: 25 },
  modal: { width: '100%', maxWidth: 360, padding: 25, borderRadius: 18, backgroundColor: COLORS.white },
  modalTitle: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: COLORS.text, marginTop: 15 },
  modalText: { textAlign: 'center', color: COLORS.textSecondary, lineHeight: 22, marginVertical: 20 },
});
