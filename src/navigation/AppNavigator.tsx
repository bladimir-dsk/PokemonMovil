import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import DetailsPokemon from '../screens/DetailsPokemon';

export type StackList = {
  Home: undefined;
  Login: undefined;
  Pokemon: { name: string };
};

const Stack = createNativeStackNavigator<StackList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" options={{ headerShown: false }} component={LoginScreen} />
      <Stack.Screen name="Home" options={{ headerShown: false }} component={HomeScreen} />
      <Stack.Screen name="Pokemon" options={{ headerShown: false }} component={DetailsPokemon} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
