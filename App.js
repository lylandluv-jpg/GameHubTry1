// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import Screens
import GameHub from './src/screens/GameHub';
import NeverHaveIEver from './src/screens/games/NeverHaveIEver';
import MostLikelyTo from './src/screens/games/MostLikelyTo';
import TruthOrDare from './src/screens/games/TruthOrDare';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="GameHub"
        screenOptions={{
          headerShown: false // Hides the default header for a custom look
        }}
      >
        <Stack.Screen name="GameHub" component={GameHub} />
        
        {/* Register the Game Screens */}
        <Stack.Screen name="NeverHaveIEver" component={NeverHaveIEver} />
        <Stack.Screen name="MostLikelyTo" component={MostLikelyTo} />
        <Stack.Screen name="TruthOrDare" component={TruthOrDare} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}