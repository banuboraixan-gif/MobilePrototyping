import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  active: string;
  onSelect: (screen: string) => void;
}

const tabs: {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { name: 'Home', label: 'Home', icon: 'home-outline' },
  { name: 'Catalog', label: 'Shop', icon: 'bag-outline' },
  { name: 'ChatList', label: 'Chat', icon: 'chatbubble-outline' },
  { name: 'Events', label: 'Events', icon: 'calendar-outline' },
  { name: 'Settings', label: 'Settings', icon: 'settings-outline' },
];

export default function BottomBar({ active, onSelect }: Props) {
  return (
    <View style={styles.bar}>
      {tabs.map(tab => {
        const selected = active === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => onSelect(tab.name)}
          >
            <Ionicons
              name={tab.icon}
              size={23}
              color={selected ? COLORS.primary : COLORS.gray}
            />
            <Text style={[
              styles.label,
              { color: selected ? COLORS.primary : COLORS.gray }
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    paddingBottom: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10,
    marginTop: 5,
  },
});
