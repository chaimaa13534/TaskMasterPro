import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskDetailsScreen({ route }) {
  const { taskId, userId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détails de la Tâche</Text>
      <Text style={styles.info}>ID de la Tâche: {taskId}</Text>
      <Text style={styles.info}>ID de l'Utilisateur: {userId}</Text>
      {/* Ici, vous pourriez chercher la tâche complète dans une base de données ou un état global */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 10 },
});