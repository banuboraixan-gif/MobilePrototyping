import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { screenImages } from '../../data/screenImages';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';

export default function OnboardingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.image}>
        <Image source={screenImages.onboarding} style={{ width: "100%", height: "100%", borderRadius: 12 }} resizeMode="cover" />
      </View>

      <View style={styles.dots}>
        <View style={styles.activeDot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <Text style={styles.title}>
        Create a prototype in just a few minutes
      </Text>

      <Text style={styles.description}>
        Explore mobile app components and create beautiful experiences with our prototyping kit.
      </Text>

      <CustomButton
        title="Next"
        onPress={() => navigation.navigate('Personalization')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 50,
    backgroundColor: COLORS.white,
  },
  image: {
    flex: 1,
    minHeight: 180,
    backgroundColor: COLORS.placeholder,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 24,
    marginBottom: 20,
  },
  activeDot: {
    width: 20,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textSecondary,
    marginVertical: 18,
  },
});

