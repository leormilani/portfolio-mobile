import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking,
} from 'react-native';

import { SKILLS, PROFILE_INFO, PROJECTS } from './src/data/portfolioData';
import ProfileCard from './src/components/ProfileCard';
import ProjectCard from './src/components/ProjectCard';
import ProjectModal from './src/components/ProjectModal';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('projetos');
  const [selectedProject, setSelectedProject] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSkill =
      selectedSkill === 'Todos' || project.tags.includes(selectedSkill);

    const matchesSearch =
      normalizedQuery === '' ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.stack.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery);

    return matchesSkill && matchesSearch;
  });

  const handleOpenLink = (url) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  const handleClearFilters = () => {
    setSelectedSkill('Todos');
    setSearchQuery('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ProfileCard profile={PROFILE_INFO} onOpenLink={handleOpenLink} />

        {/* Busca por texto */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buscar e filtrar projetos</Text>

          <View style={styles.searchBox}>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por nome, stack ou palavra-chave..."
              placeholderTextColor="#64748b"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => setSearchQuery('')}
              >
                <Text style={styles.clearButtonText}>Limpar</Text>
              </TouchableOpacity>
            )}
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
            {SKILLS.map((skill) => {
              const active = skill === selectedSkill;
              return (
                <TouchableOpacity
                  key={skill}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setSelectedSkill(skill)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {skill}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.helperText}>
            Exibindo: <Text style={styles.bold}>{selectedSkill}</Text> ({filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'projeto' : 'projetos'})
          </Text>
        </View>

        {/* Alternância de Abas */}
        <View style={styles.tabsRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'projetos' && styles.tabActive]}
            onPress={() => setActiveTab('projetos')}
          >
            <Text style={[styles.tabText, activeTab === 'projetos' && styles.tabTextActive]}>
              Projetos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'sobre' && styles.tabActive]}
            onPress={() => setActiveTab('sobre')}
          >
            <Text style={[styles.tabText, activeTab === 'sobre' && styles.tabTextActive]}>
              Resumo
            </Text>
          </TouchableOpacity>
        </View>

        {/* Conteúdo conforme aba */}
        {activeTab === 'projetos' ? (
          <View style={styles.section}>
            {filteredProjects.length > 0 ? (
              filteredProjects.map((item) => (
                <ProjectCard
                  key={item.id}
                  project={item}
                  onPress={setSelectedProject}
                />
              ))
            ) : (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>Nenhum projeto encontrado</Text>
                <Text style={styles.emptyText}>
                  Tente outro termo de busca ou limpe os filtros selecionados.
                </Text>
                <TouchableOpacity style={styles.resetButton} onPress={handleClearFilters}>
                  <Text style={styles.resetButtonText}>Resetar filtros</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>Formação e Evolução Mobile</Text>
            <Text style={styles.aboutText}>
              • Graduação em Sistemas de Informação{'\n'}
              • Pós-graduação em Engenharia de Sistemas{'\n'}
              • Experiência web com React, Node.js, Angular, Go e APIs REST{'\n'}
              • Aplicando busca, filtros, componentização e componentes nativos no React Native.
            </Text>
          </View>
        )}
      </ScrollView>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLink={handleOpenLink}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 16,
    gap: 16,
    maxWidth: 720,
    width: '100%',
    alignSelf: 'center',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    color: '#f8fafc',
    fontSize: 14,
    paddingVertical: 10,
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#0f172a',
    borderRadius: 6,
    marginLeft: 8,
  },
  clearButtonText: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  chipsRow: {
    flexDirection: 'row',
  },
  chip: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  chipActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  chipText: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  helperText: {
    color: '#94a3b8',
    fontSize: 13,
  },
  bold: {
    color: '#f8fafc',
    fontWeight: '700',
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#2563eb',
  },
  tabText: {
    color: '#94a3b8',
    fontWeight: '600',
    fontSize: 14,
  },
  tabTextActive: {
    color: '#ffffff',
  },
  emptyCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    gap: 8,
  },
  emptyTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 13,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  aboutCard: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 8,
  },
  aboutTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  aboutText: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 22,
  },
});