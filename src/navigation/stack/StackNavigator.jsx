

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from '../bottomTabs/BottomTabNavigator';
import Alert from '../bottomTabs/tabs/alerts/Alert';
import Verification from '../bottomTabs/tabs/alerts/Verification';
import Profile from '../bottomTabs/tabs/menuItem/Profile';
import WattelTop from '../topNavbar/WattelTop';
import BankSettlement from '../topNavbar/BankSettlement';
import QrScreen from '../topNavbar/QrScreen';
import Ledger from '../bottomTabs/tabs/menuItem/Ledger';
import AddService from '../bottomTabs/tabs/menuItem/AddService';


const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />

      <Stack.Screen name="Alert" component={Alert} />
      <Stack.Screen name="Verification" component={Verification} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="WattelTop" component={WattelTop} />
      <Stack.Screen name="BankSettlement" component={BankSettlement} />
      <Stack.Screen name="QrScreen" component={QrScreen} />
      <Stack.Screen name="Ledger" component={Ledger} />
      <Stack.Screen name="AddService" component={AddService} />



    </Stack.Navigator>
  );
};

export default StackNavigator;
