import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { loginSuccess } from '../store/slices/authSlice';
import { tokenStorage } from '../utils/tokenStorage';
import AuthNavigator from './AuthNavigator';
import DrawerNavigator from './DrawerNavigator';
import { View, ActivityIndicator } from 'react-native';
import { COLORS } from '../constants/colors';

const AppNavigator = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await tokenStorage.getToken();
        const user = await tokenStorage.getUser();
        if (token && user) {
          dispatch(loginSuccess({ token, user: user as any }));
        }
      } catch (error) {
        // Silent fail — just show login screen
        console.log('No saved session, showing login');
      } finally {
        setIsCheckingAuth(false);
      }
    };
    checkAuth();
  }, []);

  if (isCheckingAuth) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <DrawerNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default AppNavigator;