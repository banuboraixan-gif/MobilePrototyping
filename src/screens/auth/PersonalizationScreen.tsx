import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';

const interests = [
  'User interface',
  'User experience',
  'User research',
  'UI design',
  'User testing',
  'Service design',
  'Strategy',
  'Digital products',
];

export default function PersonalizationScreen({ navigation }: any) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (item: string) => {
    setSelected(prev =>
      prev.includes(item)
        ? prev.filter(value => value !== item)
        : [...prev, item]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        <View style={styles.progressFill} />
      </View>

      <Text style={styles.title}>Personalise your experience</Text>
      <Text style={styles.subtitle}>Choose your interests</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {interests.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => toggle(item)}
            style={[
              styles.option,
              selected.includes(item) && styles.selected
            ]}
          >
            <Text style={styles.optionText}>{item}</Text>
            {selected.includes(item) && (
              <Ionicons name="checkmark" size={21} color={COLORS.primary} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <CustomButton
        title="Next"
        onPress={() => navigation.navigate('Login')}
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
  progress: {
    height: 5,
    borderRadius: 5,
    backgroundColor: COLORS.border,
    marginBottom: 30,
  },
  progressFill: {
    width: '65%',
    height: 5,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginVertical: 15,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
    marginBottom: 10,
  },
  selected: {
    backgroundColor: COLORS.secondary,
  },
  optionText: {
    fontSize: 15,
    color: COLORS.text,
  },
});
