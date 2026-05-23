import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/task';

interface Props {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onPress: () => void;
}

export function TaskItem({ task, onToggle, onDelete, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <TouchableOpacity
        style={[styles.checkbox, task.completed && styles.checked]}
        onPress={onToggle}
      >
        {task.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.titleDone]}>
          {task.title}
        </Text>
        {task.description && (
          <Text style={styles.desc} numberOfLines={1}>
            {task.description}
          </Text>
        )}
      </View>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 16,
    borderRadius: 8,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  delete: {
    fontSize: 18,
    paddingLeft: 8,
  },
});