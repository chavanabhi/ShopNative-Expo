import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import AddressScreen from '../screens/profile/AddressScreen';

export type MainStackParamList = {
  MainTabs: undefined;
  Address: undefined;
};

const MainStack = createStackNavigator<MainStackParamList>();

const DrawerNavigator = () => {
  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
      {/* Main tabs — Home, Cart, Orders, Profile */}
      <MainStack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
      />

      {/* Address screen — accessible from Profile */}
      <MainStack.Screen
        name="Address"
        component={AddressScreen}
      />
    </MainStack.Navigator>
  );
};

export default DrawerNavigator;