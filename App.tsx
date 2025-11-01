import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ListingProvider } from './context/Provider';
import { THEME } from './styles/colors';
import Screen from './pages/Screen';
import DetailsScreen from './pages/DetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ListingProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: THEME.bg },      
            headerTintColor: THEME.text,           
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            contentStyle: { backgroundColor: THEME.bg },     
          }}
        >
          <Stack.Screen
            name="Listings"
            component={Screen}
            options={{ title: 'Skelbimai', headerShown: false }}
          />
          <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{
              title: 'Skelbimo informacija',
              animation: 'slide_from_right',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ListingProvider>
  );
}
