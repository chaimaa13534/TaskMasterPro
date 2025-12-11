import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import UserProfile from '../components/UserProfile';

export default function ProfileScreen() {
  const { user } = useAuth();

  if (!user) {
    return null; // Ou un écran de chargement
  }

  return (
    <View style={styles.container}>
      <UserProfile user={user} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
});