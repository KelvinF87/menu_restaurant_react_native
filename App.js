import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthProvider } from './src/context/AuthContext';
import PublicMenuPage from './src/pages/PublicMenuPage';
import LoginPage from './src/pages/LoginPage';
import AdminPage from './src/pages/AdminPage';

const Stack = createStackNavigator();

const ProtectedRoute = ({ children }) => {
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="PublicMenu">
          <Stack.Screen name="PublicMenu" component={PublicMenuPage} options={{ title: 'Menú Público' }} />
          <Stack.Screen name="Login" component={LoginPage} options={{ title: 'Login' }} />
          <Stack.Screen
            name="Admin"
            component={AdminPage}
            options={{ title: 'Admin Panel' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
