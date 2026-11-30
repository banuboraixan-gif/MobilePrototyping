import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useAuth } from '../context/AuthContext';

const sections: { title: string; description: string; icon: keyof typeof Ionicons.glyphMap; route: string }[] = [
  { title: 'My projects', description: 'Manage your prototypes', icon: 'layers-outline', route: 'EmptyState' },
  { title: 'Messages', description: 'Start a conversation', icon: 'chatbubbles-outline', route: 'ChatList' },
  { title: 'Explore', description: 'Discover new content', icon: 'search-outline', route: 'Search' },
  { title: 'Shop', description: 'Browse our products', icon: 'bag-outline', route: 'Catalog' },
  { title: 'Events', description: 'Discover upcoming events', icon: 'calendar-outline', route: 'Events' },
  { title: 'Map', description: 'Explore nearby places', icon: 'map-outline', route: 'Map' },
  { title: 'Subscription', description: 'Choose your plan', icon: 'diamond-outline', route: 'Subscription' },
  { title: 'Feedback', description: 'Share your experience', icon: 'star-outline', route: 'Feedback' },
];

export default function HomeScreen({ navigation }: any) {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome back</Text>
          <Text style={styles.title}>{user?.name || 'Designer'}</Text>
        </View>
        <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-outline" size={25} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <Ionicons name="layers-outline" size={45} color={COLORS.white} />
        <Text style={styles.bannerTitle}>Mobile Apps</Text>
        <Text style={styles.bannerText}>Prototyping Kit</Text>
        <Text style={styles.bannerText}>Everything you need in one place.</Text>
      </View>

      <Text style={styles.sectionTitle}>Explore features</Text>

      <View style={styles.grid}>
        {sections.map(item => (
          <TouchableOpacity
            key={item.title}
            style={styles.card}
            onPress={() => navigation.navigate(item.route)}
          >
            <View style={styles.icon}>
              <Ionicons name={item.icon} size={27} color={COLORS.primary} />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, paddingTop: 45 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  welcome: { fontSize: 14, color: COLORS.textSecondary },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginTop: 5 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center' },
  banner: { backgroundColor: COLORS.primary, borderRadius: 16, padding: 25, marginBottom: 28 },
  bannerTitle: { color: COLORS.white, fontSize: 27, fontWeight: 'bold', marginTop: 15 },
  bannerText: { color: COLORS.white, fontSize: 14, marginTop: 7 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', padding: 16, backgroundColor: COLORS.surface, borderRadius: 12, marginBottom: 14 },
  icon: { width: 45, height: 45, borderRadius: 10, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  description: { fontSize: 12, color: COLORS.textSecondary, marginTop: 6, lineHeight: 18 },
});
