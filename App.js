import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import TunnelScreen from './screens/TunnelScreen';
import RentScreen from './screens/RentScreen';
import ExportScreen from './screens/ExportScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Tunnels') {
            iconName = focused ? 'car' : 'car-outline';
          } else if (route.name === 'Rent') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Export') {
            iconName = focused ? 'download' : 'download-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: '#999',
        headerStyle: {
          backgroundColor: '#007bff',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen name="Tunnels" component={TunnelScreen} options={{ title: '🚖 隧道費' }} />
      <Tab.Screen name="Rent" component={RentScreen} options={{ title: '🚗 車租記錄' }} />
      <Tab.Screen name="Export" component={ExportScreen} options={{ title: '💾 匯出結算' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: '⚙️ 設置' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
