import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';

// Données simulées
const MOCK_TASKS = [
  { id: 1, title: 'Faire les courses', description: 'Lait, Pain, Fromage' },
  { id: 2, title: 'Appeler le médecin', description: 'Rendez-vous pour next week' },
  { id: 3, title: 'Finaliser le rapport', description: 'Pour le client X' },
];

export default function TasksScreen({ navigation }) {
  const { user } = useAuth();

  const handlePressTask = (task) => {
    navigation.navigate('TaskDetails', { taskId: task.id, userId: user.userId });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_TASKS}
        renderItem={({ item }) => <TaskCard task={item} onPress={handlePressTask} />}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
});