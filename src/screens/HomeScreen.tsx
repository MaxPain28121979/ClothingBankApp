import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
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

  const menuItems = [
    { title: 'Dashboard', icon: '📊' },
    { title: 'Search', icon: '🔍' },
    { title: 'Clothing In', icon: '👕' },
    { title: 'Clothing Out', icon: '🚪' },
    { title: 'Referrals', icon: '👥' },
    { title: 'Inventory', icon: '📦' },
    { title: 'Settings', icon: '⚙️' },
    { title: 'Calendar & Notes', icon: '📅' },
  ];

  const handleMenuPress = (title: string) => {
    if (title === 'Search') {
      (navigation as any).navigate('Search');
      return;
    }
    // Handle menu item press, for now just alert
    alert(`Pressed ${title}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcome}>Welcome, {user?.email}</Text>
      <Text style={styles.role}>Role: {user?.role}</Text>
      <View style={styles.grid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => handleMenuPress(item.title)}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  role: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItem: {
    backgroundColor: '#fff',
    width: '48%',
    aspectRatio: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  icon: {
    fontSize: 40,
    marginBottom: 10,
  },
  menuText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#ff4444',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;