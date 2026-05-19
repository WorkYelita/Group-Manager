// src/utils/ThemeContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const LIGHT = {
  dark: false,
  bg: '#f8f8f8',
  bgCard: '#ffffff',
  bgSecondary: '#f0f0f0',
  bgInput: '#e8e8e8',
  text: '#111111',
  textSub: '#555555',
  textMuted: '#888888',
  border: '#e0e0e0',
  tabBar: '#ffffff',
  tabBarBorder: '#e0e0e0',
  header: '#ffffff',
  accent: '#9333ea',
  accentLight: '#f3e8ff',
};

export const DARK = {
  dark: true,
  bg: '#0f0f1a',
  bgCard: '#1e1e2e',
  bgSecondary: '#2d2d3e',
  bgInput: '#2d2d3e',
  text: '#f3f4f6',
  textSub: '#d1d5db',
  textMuted: '#6b7280',
  border: '#2d2d3e',
  tabBar: '#1a1a2e',
  tabBarBorder: '#2d2d3e',
  header: '#1a1a2e',
  accent: '#c084fc',
  accentLight: '#2d1f3e',
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(DARK);

  useEffect(() => {
    AsyncStorage.getItem('venus_theme').then(val => {
      if (val === 'light') setTheme(LIGHT);
      else setTheme(DARK);
    });
  }, []);

  const toggleTheme = async () => {
    const next = theme.dark ? LIGHT : DARK;
    setTheme(next);
    await AsyncStorage.setItem('venus_theme', next.dark ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
