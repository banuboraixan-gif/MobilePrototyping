import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import ScreenHeader from '../components/ScreenHeader';

export default function EmptyStateScreen({ navigation }: any) {
  const [projects, setProjects] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);

  const createProject = () => {
    if (!name.trim()) return;
    setProjects(prev => [...prev, name.trim()]);
    setName('');
    setCreating(false);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="My projects"
        onBack={() => navigation.goBack()}
        rightIcon="add-outline"
        onRightPress={() => setCreating(true)}
      />

      {creating && (
        <View style={styles.form}>
          <CustomInput
            label="Project name"
            placeholder="Enter project name"
            value={name}
            onChangeText={setName}
          />
          <CustomButton title="Create project" onPress={createProject} />
          <CustomButton title="Cancel" outline onPress={() => setCreating(false)} />
        </View>
      )}

      {projects.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.image}>
            <Ionicons name="folder-open-outline" size={75} color="#A9C8F5" />
          </View>

          <Text style={styles.title}>No projects yet</Text>
          <Text style={styles.description}>
            Create your first project and start building something amazing.
          </Text>

          <View style={{ width: '100%' }}>
            <CustomButton title="Create a project" onPress={() => setCreating(true)} />
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {projects.map((project, index) => (
            <View key={index} style={styles.project}>
              <Ionicons name="folder-outline" size={30} color={COLORS.primary} />
              <Text style={styles.projectName}>{project}</Text>
              <TouchableOpacity onPress={() => setProjects(prev => prev.filter((_, i) => i !== index))}>
                <Ionicons name="trash-outline" size={22} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingTop: 30 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  image: { width: 180, height: 180, backgroundColor: COLORS.placeholder, borderRadius: 90, alignItems: 'center', justifyContent: 'center', marginBottom: 30 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  description: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 23, marginVertical: 20 },
  form: { padding: 20, backgroundColor: COLORS.surface },
  list: { padding: 20 },
  project: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18, backgroundColor: COLORS.surface, borderRadius: 12, marginBottom: 12 },
  projectName: { flex: 1, fontSize: 16, fontWeight: '600', color: COLORS.text },
});
