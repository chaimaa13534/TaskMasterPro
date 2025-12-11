import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskItem({ title, completed }) {
  return (
    <View style={styles.container}>
      <Text style={[styles.text, completed && styles.completedText]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  text: {
    fontSize: 16,
    marginLeft: 10,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
});