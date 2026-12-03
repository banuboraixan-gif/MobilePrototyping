import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { eventImages } from '../data/screenImages';
import ScreenHeader from '../components/ScreenHeader';

const events = [
  { id: '1', title: 'Design Conference', date: 'December 10, 2026', location: 'Almaty', category: 'Design' },
  { id: '2', title: 'Mobile App Workshop', date: 'December 15, 2026', location: 'Astana', category: 'Technology' },
  { id: '3', title: 'Creative Meetup', date: 'December 20, 2026', location: 'Almaty', category: 'Community' },
  { id: '4', title: 'UX Research Day', date: 'December 25, 2026', location: 'Online', category: 'Design' },
];

export default function EventsScreen({ navigation }: any) {
  const [category, setCategory] = useState('All');
  const [joined, setJoined] = useState<string[]>([]);

  const filtered = events.filter(event => category === 'All' || event.category === category);

  const toggle = (id: string) => {
    setJoined(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Events" rightIcon="map-outline" onRightPress={() => navigation.navigate('Map')} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Discover events</Text>
        <Text style={styles.subtitle}>Find something interesting near you.</Text>

        <View style={styles.categories}>
          {['All', 'Design', 'Technology', 'Community'].map(item => (
            <TouchableOpacity key={item} style={[styles.tag, category === item && styles.active]} onPress={() => setCategory(item)}>
              <Text style={[styles.tagText, category === item && { color: COLORS.white }]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.map(event => (
          <View key={event.id} style={styles.card}>
            <View style={styles.image}>
              <Image source={eventImages[event.id]} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
            </View>

            <View style={styles.info}>
              <Text style={styles.category}>{event.category}</Text>
              <Text style={styles.name}>{event.title}</Text>

              <View style={styles.row}>
                <Ionicons name="calendar-outline" size={17} color={COLORS.gray} />
                <Text style={styles.detail}>{event.date}</Text>
              </View>

              <View style={styles.row}>
                <Ionicons name="location-outline" size={17} color={COLORS.gray} />
                <Text style={styles.detail}>{event.location}</Text>
              </View>

              <TouchableOpacity style={[styles.button, joined.includes(event.id) && styles.joined]} onPress={() => toggle(event.id)}>
                <Text style={[styles.buttonText, joined.includes(event.id) && { color: COLORS.primary }]}>
                  {joined.includes(event.id) ? 'Joined - Cancel' : 'Join event'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginVertical: 12 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 18 },
  tag: { paddingHorizontal: 13, paddingVertical: 10, borderRadius: 20, backgroundColor: COLORS.surface },
  active: { backgroundColor: COLORS.primary },
  tagText: { fontSize: 12, color: COLORS.text },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 15, overflow: 'hidden', marginBottom: 20 },
  image: { height: 220, backgroundColor: COLORS.placeholder, alignItems: 'center', justifyContent: 'center' },
  info: { padding: 18 },
  category: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  name: { fontSize: 21, fontWeight: 'bold', color: COLORS.text, marginVertical: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 5 },
  detail: { color: COLORS.textSecondary, fontSize: 13 },
  button: { backgroundColor: COLORS.primary, borderRadius: 9, padding: 13, marginTop: 15 },
  joined: { backgroundColor: COLORS.secondary },
  buttonText: { textAlign: 'center', color: COLORS.white, fontWeight: '600' },
});

