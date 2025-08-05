import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { AuthProvider } from './src/context/AuthContext';

// Import screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import DashboardScreen from './src/screens/DashboardScreen';

// Import admin screens
import AdminLoginScreen from './src/screens/admin/AdminLoginScreen';
import AdminDashboardScreen from './src/screens/admin/AdminDashboardScreen';

// Temporarily comment out problematic imports
// import UserManagementScreen from './src/screens/admin/UserManagementScreen';
// import ContentManagementScreen from './src/screens/admin/ContentManagementScreen';
// import ChatModerationScreen from './src/screens/admin/ChatModerationScreen';
// import BranchManagementScreen from './src/screens/admin/BranchManagementScreen';
// import AnalyticsScreen from './src/screens/admin/AnalyticsScreen';
// import SystemSettingsScreen from './src/screens/admin/SystemSettingsScreen';

const Stack = createStackNavigator();

const theme = {
  colors: {
    primary: '#8B4513',
    accent: '#D4AF37',
    background: '#F5F5F0',
    surface: '#FFFFFF',
    text: '#2C2C2C',
    disabled: '#CCCCCC',
    placeholder: '#999999',
  },
};

export default function App() {
  return (
    <AuthProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator 
            initialRouteName="Welcome"
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            
            {/* Admin Screens */}
            <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
            <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
            {/* Temporarily commented out to isolate the error
            <Stack.Screen name="UserManagement" component={UserManagementScreen} />
            <Stack.Screen name="ContentManagement" component={ContentManagementScreen} />
            <Stack.Screen name="ChatModeration" component={ChatModerationScreen} />
            <Stack.Screen name="BranchManagement" component={BranchManagementScreen} />
            <Stack.Screen name="Analytics" component={AnalyticsScreen} />
            <Stack.Screen name="SystemSettings" component={SystemSettingsScreen} />
            */}
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </AuthProvider>
  );
}
