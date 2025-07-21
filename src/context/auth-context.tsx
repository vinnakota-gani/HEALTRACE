"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  name: string;
  email: string;
  role: 'doctor' | 'patient' | 'caretaker';
  location: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (userData: Omit<User, 'location'>) => void;
  logout: () => void;
  signup: (userData: User) => void;
  updateUser: (userData: User) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
        console.error("Could not parse user from localStorage", error);
        localStorage.removeItem('user');
    } finally {
        setLoading(false);
    }
  }, []);

  const login = (userData: Omit<User, 'location'>) => {
    const fullUserData = { ...userData, location: 'San Francisco, CA' }; // Default location for simplicity
    localStorage.setItem('user', JSON.stringify(fullUserData));
    setUser(fullUserData);
    router.push('/');
  };

  const signup = (userData: User) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    router.push('/');
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login-options');
  };

  const updateUser = (userData: User) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
