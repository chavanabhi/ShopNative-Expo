import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import {
  setLoading,
  loginSuccess,
  logoutSuccess,
  setError,
  clearError,
} from '../store/slices/authSlice';
import { loginApi, registerApi, LoginPayload, RegisterPayload } from '../api/authApi';
import { tokenStorage } from '../utils/tokenStorage';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const login = async (payload: LoginPayload): Promise<boolean> => {
    try {
      dispatch(clearError());
      dispatch(setLoading(true));

      const data = await loginApi(payload);

      // Save token + user to AsyncStorage
      await tokenStorage.saveToken(data.token);
      await tokenStorage.saveUser(data.user);

      // Update Redux store
      dispatch(loginSuccess({ token: data.token, user: data.user }));

      return true;
    } catch (err: any) {
      const message = err?.message || 'Login failed. Please try again.';
      dispatch(setError(message));
      return false;
    }
  };

  const register = async (payload: RegisterPayload): Promise<boolean> => {
    try {
      dispatch(clearError());
      dispatch(setLoading(true));

      await registerApi(payload);

      // After register → do NOT auto-login, redirect to login
      dispatch(setLoading(false));
      return true;
    } catch (err: any) {
      const message = err?.message || 'Registration failed. Please try again.';
      dispatch(setError(message));
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    await tokenStorage.clearAll();
    dispatch(logoutSuccess());
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
  };
};