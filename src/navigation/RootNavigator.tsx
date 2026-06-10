import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfessionalsScreen from '../screens/ProfessionalsScreen';
import ShiftsScreen from '../screens/ShiftsScreen';
import MyApplicationsScreen from '../screens/MyApplicationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ color, variant }: { color: string; variant: 'square' | 'circle' }) => (
  <View
    style={[
      styles.tabIcon,
      { backgroundColor: color },
      variant === 'circle' && styles.tabIconCircle,
    ]}
  />
);

const SquareIcon = (props: { color: string }) => <TabIcon {...props} variant="square" />;
const CircleIcon = (props: { color: string }) => <TabIcon {...props} variant="circle" />;

const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animation: 'default',
      contentStyle: { backgroundColor: '#0d2d52' },
    }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

const DashboardTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#0d2d52' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: '600' },
      tabBarStyle: {
        backgroundColor: '#0d2d52',
        borderTopColor: 'rgba(255,255,255,0.1)',
      },
      tabBarActiveTintColor: '#4db8ff',
      tabBarInactiveTintColor: 'rgba(255,255,255,0.5)',
      tabBarLabelStyle: { fontSize: 11, marginBottom: 2 },
    }}>
    <Tab.Screen
      name="Dashboard"
      component={DashboardScreen}
      options={{
        title: 'Dashboard',
        tabBarLabel: 'Home',
        tabBarIcon: SquareIcon,
      }}
    />
    <Tab.Screen
      name="Professionals"
      component={ProfessionalsScreen}
      options={{
        title: 'Find Professionals',
        tabBarLabel: 'Professionals',
        tabBarIcon: CircleIcon,
      }}
    />
    <Tab.Screen
      name="Shifts"
      component={ShiftsScreen}
      options={{
        title: 'Open Shifts',
        tabBarLabel: 'Shifts',
        tabBarIcon: SquareIcon,
      }}
    />
    <Tab.Screen
      name="Applications"
      component={MyApplicationsScreen}
      options={{
        title: 'My Applications',
        tabBarLabel: 'Applications',
        tabBarIcon: SquareIcon,
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: 'Profile',
        tabBarLabel: 'Profile',
        tabBarIcon: CircleIcon,
      }}
    />
  </Tab.Navigator>
);

export const RootNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4db8ff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainApp" component={DashboardTabs} />
        </Stack.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabIcon: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
  tabIconCircle: {
    borderRadius: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0d2d52',
  },
});
