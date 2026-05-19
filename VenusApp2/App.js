// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ThemeProvider, useTheme } from './src/utils/ThemeContext';
import HoyScreen from './src/screens/HoyScreen';
import IdeasScreen from './src/screens/IdeasScreen';
import HashtagsScreen from './src/screens/HashtagsScreen';
import TareasScreen from './src/screens/TareasScreen';
import ImportarScreen from './src/screens/ImportarScreen';

const Tab = createMaterialTopTabNavigator();

function AppNavigator() {
  const { theme, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.header }} edges={['top']}>
      <StatusBar style={theme.dark ? 'light' : 'dark'} backgroundColor={theme.header} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.header, borderBottomColor: theme.border }]}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Venus · Mecano</Text>
          <Text style={[styles.headerSub, { color: theme.textMuted }]}>Gestión de Instagram</Text>
        </View>
        <TouchableOpacity onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: theme.bgSecondary }]}>
          <Ionicons
            name={theme.dark ? 'sunny-outline' : 'moon-outline'}
            size={18}
            color={theme.accent}
          />
        </TouchableOpacity>
      </View>

      {/* Tabs with swipe */}
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: theme.header, borderBottomColor: theme.border, borderBottomWidth: 1 },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '700', textTransform: 'none' },
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: theme.textMuted,
          tabBarIndicatorStyle: { backgroundColor: theme.accent, height: 2 },
          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: 'auto', paddingHorizontal: 14 },
          swipeEnabled: true,
          animationEnabled: true,
        }}
      >
        <Tab.Screen name="Hoy"      component={HoyScreen}      options={{ tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={15} color={color} /> }} />
        <Tab.Screen name="Ideas"    component={IdeasScreen}    options={{ tabBarIcon: ({ color }) => <Ionicons name="bulb-outline" size={15} color={color} /> }} />
        <Tab.Screen name="Hashtags" component={HashtagsScreen} options={{ tabBarIcon: ({ color }) => <Ionicons name="pricetag-outline" size={15} color={color} /> }} />
        <Tab.Screen name="Tareas"   component={TareasScreen}   options={{ tabBarIcon: ({ color }) => <Ionicons name="checkbox-outline" size={15} color={color} /> }} />
        <Tab.Screen name="Importar" component={ImportarScreen} options={{ tabBarIcon: ({ color }) => <Ionicons name="cloud-upload-outline" size={15} color={color} /> }} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  headerSub: { fontSize: 11, marginTop: 1 },
  themeBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
});
