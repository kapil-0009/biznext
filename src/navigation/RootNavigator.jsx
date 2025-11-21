import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Auth from './Auth';
import StackNavigator from './stack/StackNavigator';
import { AuthContext } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { isLoggedIn } = useContext(AuthContext);

  console.log('RootNavigator rendered, isLoggedIn:', isLoggedIn);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen 
          name="AuthStack" 
          component={Auth}
          options={{ animationEnabled: false }}
        />
      ) : (
        <Stack.Screen 
          name="AppStack" 
          component={StackNavigator}
          options={{ animationEnabled: false }}
        />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
