import React from 'react';
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#4CAF50',
        headerStyle: { backgroundColor: '#4CAF50' },
        headerTintColor: '#fff',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tarefas',
          tabBarIcon: ({ color }) => <TabIcon name="📋" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Configurações',
          tabBarIcon: ({ color }) => <TabIcon name="⚙️" />,
        }}
      />
    </Tabs>
  );
}

function TabIcon({ name }: { name: string }) {
  const React = require('react');
  const { Text } = require('react-native');
  return <Text style={{ fontSize: 20 }}>{name}</Text>;
}