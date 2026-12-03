import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { placeImages } from '../data/screenImages';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function LocationDetailsScreen({ navigation, route }: any) {
  const place = route.params?.place || {
    name: 'Central Park',
    address: 'Almaty, Kazakhstan',
    category: 'Park',
    rating: '4.8',
  };

  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Location details" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.image}>
          <Image source={placeImages[place.name] || placeImages["Central Park"]} style={{ width: "100%", height: "100%", borderRadius: 15 }} resizeMode="cover" />

          <TouchableOpacity style={styles.favorite} onPress={() => setSaved(!saved)}>
            <Ionicons name={saved ? 'heart' : 'heart-outline'} size={25} color={saved ? COLORS.error : COLORS.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.category}>{place.category}</Text>
        <Text style={styles.title}>{place.name}</Text>

        <View style={styles.row}>
          <Ionicons name="location-outline" size={22} color={COLORS.primary} />
          <Text style={styles.description}>{place.address}</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="star" size={22} color={COLORS.warning} />
          <Text style={styles.description}>{place.rating} - Demo rating</Text>
        </View>

        <Text style={styles.heading}>About this place</Text>

        <Text style={styles.description}>
          Discover this location in our interactive mobile prototyping kit. Explore nearby places and save your favourite destinations.
        </Text>

        <View style={styles.info}>
          <Ionicons name="information-circle-outline" size={25} color={COLORS.primary} />
          <Text style={styles.infoText}>This location is part of the demo application.</Text>
        </View>

        <CustomButton title={saved ? 'Remove from saved' : 'Save location'} onPress={() => setSaved(!saved)} />

        <CustomButton title="Back to map" outline onPress={() => navigation.navigate('Map')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24 },
  image: { height: 250, backgroundColor: COLORS.placeholder, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 25 },
  favorite: { position: 'absolute', top: 15, right: 15, width: 45, height: 45, borderRadius: 25, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  category: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  title: { fontSize: 29, fontWeight: 'bold', color: COLORS.text, marginVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 8 },
  description: { flexShrink: 1, fontSize: 15, color: COLORS.textSecondary, lineHeight: 24 },
  heading: { fontSize: 21, fontWeight: 'bold', color: COLORS.text, marginTop: 25, marginBottom: 12 },
  info: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18, borderRadius: 12, backgroundColor: COLORS.secondary, marginVertical: 25 },
  infoText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
});

