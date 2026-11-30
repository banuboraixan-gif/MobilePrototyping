import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

export default function FeedbackScreen({ navigation }: any) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const labels = [
    'Select your rating',
    'Very bad',
    'Bad',
    'Average',
    'Good',
    'Excellent',
  ];

  return (
    <View style={styles.container}>
      <ScreenHeader title="Feedback" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        {submitted ? (
          <View style={styles.success}>
            <Ionicons name="checkmark-circle" size={90} color={COLORS.success} />
            <Text style={styles.title}>Thank you!</Text>
            <Text style={styles.description}>Your demo feedback has been recorded for this session.</Text>
            <View style={{ width: '100%' }}>
              <CustomButton title="Done" onPress={() => navigation.goBack()} />
            </View>
          </View>
        ) : (
          <>
            <View style={styles.image}>
              <Ionicons name="chatbubble-ellipses-outline" size={65} color={COLORS.primary} />
            </View>

            <Text style={styles.title}>How was your experience?</Text>
            <Text style={styles.description}>
              Your opinion helps us improve our application.
            </Text>

            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map(value => (
                <TouchableOpacity key={value} onPress={() => setRating(value)}>
                  <Ionicons
                    name={value <= rating ? 'star' : 'star-outline'}
                    size={37}
                    color={value <= rating ? COLORS.warning : COLORS.gray}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.rating}>{labels[rating]}</Text>

            <Text style={styles.label}>Tell us more</Text>

            <TextInput
              multiline
              value={feedback}
              onChangeText={setFeedback}
              placeholder="Write your feedback here..."
              placeholderTextColor={COLORS.gray}
              style={styles.input}
            />

            <CustomButton
              title="Submit feedback"
              disabled={rating === 0}
              onPress={() => setSubmitted(true)}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  content: { padding: 24, flexGrow: 1 },
  image: { height: 170, backgroundColor: COLORS.placeholder, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 30 },
  title: { fontSize: 27, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginTop: 15 },
  description: { fontSize: 15, lineHeight: 22, color: COLORS.textSecondary, textAlign: 'center', marginVertical: 20 },
  stars: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginVertical: 15 },
  rating: { textAlign: 'center', color: COLORS.primary, fontSize: 16, fontWeight: '600', marginBottom: 30 },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginBottom: 10 },
  input: { minHeight: 130, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 15, textAlignVertical: 'top', fontSize: 15, color: COLORS.text, marginBottom: 20 },
  success: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
