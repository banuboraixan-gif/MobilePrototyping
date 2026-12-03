import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { avatarImages } from '../data/screenImages';
import { Chat } from '../types';

interface Props {
  chat: Chat;
  onPress: () => void;
}

export default function ChatItem({ chat, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <View style={styles.avatar}>
        {avatarImages[chat.name] ? <Image source={avatarImages[chat.name]} style={{ width: 50, height: 50, borderRadius: 25 }} resizeMode="cover" /> : <Ionicons name="person" size={24} color="#A9C8F5" />}
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{chat.name}</Text>
        <Text style={styles.message} numberOfLines={1}>
          {chat.message}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.time}>{chat.time}</Text>
        {chat.unread > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{chat.unread}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.placeholder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  message: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  right: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  time: {
    fontSize: 11,
    color: COLORS.gray,
  },
  badge: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 11,
  },
});

