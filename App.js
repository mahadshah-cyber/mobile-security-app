import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import VaultScreen from './src/screens/VaultScreen';
import NotesScreen from './src/screens/NotesScreen';
import SecurityScanScreen from './src/screens/SecurityScanScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{
          headerStyle: {backgroundColor: '#0d0d17'},
          headerTintColor: '#fff',
          tabBarStyle: {backgroundColor: '#0d0d17', borderTopColor: '#2a2a3a'},
          tabBarActiveTintColor: '#dc2626',
          tabBarInactiveTintColor: '#666',
        }}>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Vault" component={VaultScreen} />
          <Tab.Screen name="Notes" component={NotesScreen} />
          <Tab.Screen name="Scan" component={SecurityScanScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
