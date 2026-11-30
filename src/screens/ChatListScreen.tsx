import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../theme/colors';
import { chats } from '../data/chats';
import ChatItem from '../components/ChatItem';
import CustomInput from '../components/CustomInput';
import ScreenHeader from '../components/ScreenHeader';

export default function ChatListScreen({ navigation }: any) {
  const [search, setSearch] = useState('');

  const filtered = chats.filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Messages" />
      <View style={styles.content}>
        <CustomInput
          placeholder="Search messages"
          value={search}
          onChangeText={setSearch}
        />

        <ScrollView showsVerticalScrollIndicator={false}>
          {filtered.map(chat => (
            <ChatItem
              key={chat.id}
              chat={chat}
              onPress={() => navigation.navigate('Chat', { chat })}
            />
          ))}

          {filtered.length === 0 && (
            <Text style={styles.empty}>No conversations found</Text>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 40,
  },
});
