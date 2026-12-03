import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { placeImages } from '../data/screenImages';
import ScreenHeader from '../components/ScreenHeader';
import CustomInput from '../components/CustomInput';

const places = [
  { id: '1', name: 'Central Park', address: 'Almaty, Kazakhstan', category: 'Park', rating: '4.8', x: 22, y: 25 },
  { id: '2', name: 'Creative Hub', address: 'Almaty, Kazakhstan', category: 'Workspace', rating: '4.9', x: 68, y: 35 },
  { id: '3', name: 'City Cafe', address: 'Almaty, Kazakhstan', category: 'Cafe', rating: '4.7', x: 45, y: 68 },
];

export default function MapScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const filtered = places.filter(place => place.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={styles.container}>
      <ScreenHeader title="Explore map" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <CustomInput placeholder="Search places..." value={search} onChangeText={setSearch} />

        <View style={styles.map}>
          {[20, 40, 60, 80].map(value => (
            <React.Fragment key={value}>
              <View style={[styles.verticalRoad, { left: `${value}%` }]} />
              <View style={[styles.horizontalRoad, { top: `${value}%` }]} />
            </React.Fragment>
          ))}

          <View style={styles.park} />
          <View style={styles.parkTwo} />

          {filtered.map(place => (
            <TouchableOpacity
              key={place.id}
              style={[styles.pin, { left: `${place.x}%`, top: `${place.y}%` }]}
              onPress={() => navigation.navigate('LocationDetails', { place })}
            >
              <Ionicons name="location" size={39} color={COLORS.primary} />
            </TouchableOpacity>
          ))}

          <View style={styles.mapLabel}>
            <Text style={styles.mapText}>Almaty - Demo map</Text>
          </View>
        </View>

        <TouchableOpacity style={{ backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, marginTop: 10 }} onPress={() => Linking.openURL("https://www.google.com/maps/search/?api=1&query=Almaty,Kazakhstan")}><Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>Open real map</Text></TouchableOpacity><Text style={styles.heading}>Nearby places</Text>

        {filtered.map(place => (
          <TouchableOpacity key={place.id} style={styles.card} onPress={() => navigation.navigate('LocationDetails', { place })}>
            <View style={styles.icon}>
              <Image source={placeImages[place.name]} style={{ width: 65, height: 65, borderRadius: 10 }} resizeMode="cover" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{place.name}</Text>
              <Text style={styles.description}>{place.category} - {place.address}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
          </TouchableOpacity>
        ))}

        {filtered.length === 0 && <Text style={styles.description}>No places found.</Text>}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 20 },
  map: { height: 330, backgroundColor: '#E8EDF2', borderRadius: 15, overflow: 'hidden', position: 'relative', marginVertical: 15 },
  verticalRoad: { position: 'absolute', width: 13, height: '100%', backgroundColor: '#FFFFFF' },
  horizontalRoad: { position: 'absolute', height: 13, width: '100%', backgroundColor: '#FFFFFF' },
  park: { position: 'absolute', top: '5%', left: '5%', width: '27%', height: '28%', borderRadius: 10, backgroundColor: '#C8E6C9' },
  parkTwo: { position: 'absolute', bottom: '5%', right: '5%', width: '30%', height: '24%', borderRadius: 10, backgroundColor: '#C8E6C9' },
  pin: { position: 'absolute', marginLeft: -19, marginTop: -35 },
  mapLabel: { position: 'absolute', bottom: 12, left: 12, padding: 8, backgroundColor: COLORS.white, borderRadius: 7 },
  mapText: { fontSize: 11, color: COLORS.textSecondary },
  heading: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, marginVertical: 15 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 15, borderRadius: 12, backgroundColor: COLORS.surface, marginBottom: 12 },
  icon: { width: 65, height: 65, borderRadius: 10, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  description: { fontSize: 12, color: COLORS.textSecondary, marginTop: 6 },
});


