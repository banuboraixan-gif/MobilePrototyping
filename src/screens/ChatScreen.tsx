import React, { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { Message } from '../types';
import ScreenHeader from '../components/ScreenHeader';

export default function ChatScreen({ navigation, route }: any) {
  const chat = route.params?.chat;
  const [text, setText] = useState('');
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello! How are you?', sender: 'other', time: '10:30' },
    { id: '2', text: 'Hi! I am doing great.', sender: 'me', time: '10:35' },
    { id: '3', text: chat?.message || 'How is your project going?', sender: 'other', time: '10:42' },
  ]);

  const send = () => {
    if (!text.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages(prev => [...prev, message]);
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader
        title={chat?.name || 'Chat'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        <Text style={styles.date}>Today</Text>

        {messages.map(message => (
          <View
            key={message.id}
            style={[
              styles.message,
              message.sender === 'me' ? styles.myMessage : styles.otherMessage,
            ]}
          >
            <Text style={[
              styles.messageText,
              message.sender === 'me' && { color: COLORS.white },
            ]}>
              {message.text}
            </Text>

            <Text style={[
              styles.time,
              message.sender === 'me' && { color: '#DCEAFF' },
            ]}>
              {message.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a message..."
          placeholderTextColor={COLORS.gray}
          value={text}
          onChangeText={setText}
          onSubmitEditing={send}
        />

        <TouchableOpacity style={styles.send} onPress={send}>
          <Ionicons name="send" size={21} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  messages: { padding: 20, flexGrow: 1 },
  date: { textAlign: 'center', color: COLORS.gray, fontSize: 12, marginBottom: 25 },
  message: { maxWidth: '80%', padding: 14, borderRadius: 15, marginBottom: 15 },
  myMessage: { alignSelf: 'flex-end', backgroundColor: COLORS.primary, borderBottomRightRadius: 3 },
  otherMessage: { alignSelf: 'flex-start', backgroundColor: COLORS.surface, borderBottomLeftRadius: 3 },
  messageText: { fontSize: 15, color: COLORS.text, lineHeight: 21 },
  time: { fontSize: 10, color: COLORS.gray, textAlign: 'right', marginTop: 7 },
  inputRow: { flexDirection: 'row', alignItems: 'center', padding: 15, borderTopWidth: 1, borderTopColor: COLORS.border, gap: 10 },
  input: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 12, padding: 14, fontSize: 15, color: COLORS.text },
  send: { width: 48, height: 48, backgroundColor: COLORS.primary, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});

