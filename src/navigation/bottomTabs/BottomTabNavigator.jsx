import { View, Text, Image } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from './tabs/Home'
import Dashboard from './tabs/Dashboard'
import HelpCenter from './tabs/HelpCenter'
import Menu from './tabs/Menu'
import Icon from 'react-native-vector-icons/MaterialIcons';





const Tab = createBottomTabNavigator()
const BottomTabNavigator = () => {
  return (

    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#001082",
      }}
    >
      <Tab.Screen name="Home" component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ size, color }) => {
            return <Icon name="home" size={size} color={color} />
          },
        }} />


      <Tab.Screen name="Dashboard" component={Dashboard}
        options={{
          headerShown: false,
          tabBarIcon: ({ size, color }) => {
         
            return <Icon name="dashboard" size={size} color={color} />
          },
        }} />


      <Tab.Screen name="Help Center" component={HelpCenter} options={{
        headerShown: false,
        tabBarIcon: ({ size, color }) => {
          return<Icon name="support-agent" size={size} color={color} />
        },
      }} />


      <Tab.Screen name="Menu" component={Menu}
        options={{
          headerShown: false,
          tabBarIcon: ({ size, color }) => {
            return <Icon name="menu" size={size} color={color} />
          },
        }} />



    </Tab.Navigator>

    

  )
}

export default BottomTabNavigator