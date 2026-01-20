import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { digestStringAsync, CryptoDigestAlgorithm } from 'expo-crypto';

interface User {
  email: string;
  role: 'admin' | 'donor' | 'recipient';
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string, role: 'admin' | 'donor' | 'recipient') => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };
    loadUser();
  }, []);

  const hashPassword = async (password: string) => {
    return await digestStringAsync(CryptoDigestAlgorithm.SHA256, password);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(await AsyncStorage.getItem('users') || '[]');
    const hashed = await hashPassword(password);
    const foundUser = users.find((u: any) => u.email === email && u.hashedPassword === hashed);
    if (foundUser) {
      setUser({email: foundUser.email, role: foundUser.role});
      await AsyncStorage.setItem('currentUser', JSON.stringify({email: foundUser.email, role: foundUser.role}));
      return true;
    }
    return false;
  };

  const register = async (email: string, password: string, role: 'admin' | 'donor' | 'recipient'): Promise<boolean> => {
    const users = JSON.parse(await AsyncStorage.getItem('users') || '[]');
    if (users.find((u: any) => u.email === email)) return false;
    const hashed = await hashPassword(password);
    users.push({email, hashedPassword: hashed, role});
    await AsyncStorage.setItem('users', JSON.stringify(users));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{user, login, register, logout}}>
      {children}
    </AuthContext.Provider>
  );
};