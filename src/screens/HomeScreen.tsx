import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    if (!user) {
      (navigation as any).reset({ index: 0, routes: [{ name: 'Login' }] });
    }
  }, [user, navigation]);

  const handleDonate = () => {
    Alert.alert('Donate', 'Feature to donate clothes');
  };

  const handleRequest = () => {
    Alert.alert('Request', 'Feature to request clothes');
  };

  const handleManage = () => {
    Alert.alert('Manage', 'Feature to manage inventory');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Clothing Bank</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Role: {user?.role}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Donate Clothes" onPress={handleDonate} />
        <Button title="Request Clothes" onPress={handleRequest} />
        {user?.role === 'admin' && <Button title="Manage Inventory" onPress={handleManage} />}
      </View>
      <Button title="Logout" onPress={logout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 20,
  },
});

export default HomeScreen;