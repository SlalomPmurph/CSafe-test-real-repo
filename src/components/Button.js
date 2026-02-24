import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export function Button({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12, backgroundColor: '#007AFF', borderRadius: 4 }}>
      <Text style={{ color: '#fff', fontWeight: 'bold' }}>{title}</Text>
    </TouchableOpacity>
  );
}

