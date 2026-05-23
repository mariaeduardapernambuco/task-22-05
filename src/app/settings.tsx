import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTaskStore } from '../store/useTaskStore';

export default function SettingsScreen() {
  const tasks = useTaskStore((s) => s.tasks);
  const clearCompleted = useTaskStore((s) => s.clearCompleted);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const handleClear = () => {
    if (!completed) {
      Alert.alert('Info', 'Nenhuma tarefa concluída');
      return;
    }
    Alert.alert('Limpar', `Remover ${completed} tarefas concluídas?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Limpar', style: 'destructive', onPress: clearCompleted },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Estatísticas</Text>
        <View style={styles.stats}>
          <StatBox number={total} label="Total" color="#2196F3" />
          <StatBox number={pending} label="Pendentes" color="#FFA726" />
          <StatBox number={completed} label="Concluídas" color="#4CAF50" />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ações</Text>
        <TouchableOpacity style={styles.button} onPress={handleClear}>
          <Text style={styles.buttonText}>Limpar Concluídas</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Sobre</Text>
        <Text style={styles.appName}>Tasks App v2.0</Text>
        <Text style={styles.appDesc}>
          App de tarefas com Zustand + Expo Router
        </Text>
      </View>
    </View>
  );
}

function StatBox({
  number,
  label,
  color,
}: {
  number: number;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statNumber, { color }]}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#FFF3E0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#E65100',
    fontSize: 16,
    fontWeight: '600',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 8,
  },
  appDesc: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});