import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProjectCard({ project, onPress }) {
  return (
    <TouchableOpacity
      style={styles.projectCard}
      activeOpacity={0.8}
      onPress={() => onPress(project)}
    >
      <View style={styles.projectHeader}>
        <Text style={styles.projectTitle}>{project.title}</Text>
        <Text style={styles.projectAction}>Ver detalhes →</Text>
      </View>
      <Text style={styles.projectStack}>{project.stack}</Text>
      <Text style={styles.projectSummary}>{project.summary}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  projectCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 4,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  projectAction: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  projectStack: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  projectSummary: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
});