import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTaskStore } from '../store/useTaskStore';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const router = useRouter();
  const tasks = useTaskStore((s) => s.tasks);
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  if (!tasks.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Nenhuma tarefa</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggle={() => toggleTask(item.id)}
          onDelete={() => deleteTask(item.id)}
          onPress={() => router.push(`/task/${item.id}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});