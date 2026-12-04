import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProjectModal({ project, onClose, onOpenLink }) {
  return (
    <Modal
      visible={!!project}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {project && (
            <>
              <Text style={styles.modalTitle}>{project.title}</Text>
              <Text style={styles.modalStack}>{project.stack}</Text>
              <Text style={styles.modalDescription}>{project.details}</Text>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => onOpenLink(project.repoUrl)}
                >
                  <Text style={styles.primaryButtonText}>Abrir GitHub</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={onClose}
                >
                  <Text style={styles.secondaryButtonText}>Fechar</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.78)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    gap: 10,
  },
  modalTitle: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '700',
  },
  modalStack: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  modalDescription: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 4,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  secondaryButtonText: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 14,
  },
});