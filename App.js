// App.js - El corazón de Ohana Wallet
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importamos nuestras 4 pantallas
import WhatIfScreen from './src/screens/WhatIfScreen';
import AmortizationScreen from './src/screens/AmortizationScreen';
import RecommendationScreen from './src/screens/RecommendationScreen';
import CalendarScreen from './src/screens/CalendarScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, // Ocultamos el título de arriba para usar el nuestro
          tabBarStyle: {
            backgroundColor: '#1a1a1a',
            borderTopColor: '#334155',
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          tabBarActiveTintColor: '#deff9a', // El verde de Stitch para la pestaña activa
          tabBarInactiveTintColor: '#64748b',
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Tarjetas') {
              iconName = focused ? 'card' : 'card-outline';
            } else if (route.name === 'Préstamos') {
              iconName = focused ? 'trending-down' : 'trending-down-outline';
            } else if (route.name === 'Match') {
              iconName = focused ? 'sparkles' : 'sparkles-outline';
            } else if (route.name === 'Calendario') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Tarjetas" component={WhatIfScreen} />
        <Tab.Screen name="Préstamos" component={AmortizationScreen} />
        <Tab.Screen name="Match" component={RecommendationScreen} />
        <Tab.Screen name="Calendario" component={CalendarScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}