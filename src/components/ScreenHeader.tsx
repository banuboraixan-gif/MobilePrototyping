import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  title: string;
  onBack?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
}

export default function ScreenHeader({ title, onBack, rightIcon, onRightPress }: Props) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.icon} onPress={onBack} disabled={!onBack}>
        {onBack && <Ionicons name="chevron-back" size={24} color={COLORS.primary} />}
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity style={styles.icon} onPress={onRightPress}>
        {rightIcon && <Ionicons name={rightIcon} size={23} color={COLORS.primary} />}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },
  icon: {
    width: 36,
    alignItems: 'center',
  },
});
