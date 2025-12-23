import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import StoreScreen from '../screens/StoreScreen';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',

      
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#7c3aed',
        tabBarInactiveTintColor: '#6b7280',
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="🏠" active={color === '#7c3aed'} />
          ),
        }}
      />

      <Tab.Screen
        name="Leaderboard"
        component={LeaderboardScreen}
        options={{
          tabBarLabel: 'Ranking',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="📊" active={color === '#7c3aed'} />
          ),
        }}
      />

      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{
          tabBarLabel: 'Store',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="🛒" active={color === '#7c3aed'} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="👤" active={color === '#7c3aed'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

/* ================= Reusable Icon ================= */
function TabIcon({ icon, active }) {
  return (
    <View style={styles.iconContainer}>
      <View
        style={[
          styles.iconCircle,
          active && styles.iconCircleActive,
        ]}
      >
        <Text style={styles.icon}>{icon}</Text>
      </View>
    </View>
  );
}

/* ================= Styles ================= */
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#16213e',
    borderTopWidth: 0,
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: -5,
  },
  tabBarIcon: {
    marginTop: 5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: 'rgba(124, 58, 237, 0.2)',
  },
  icon: {
    fontSize: 24,
  },
});
