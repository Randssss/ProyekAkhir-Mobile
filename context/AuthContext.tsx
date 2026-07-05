  import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
  import AsyncStorage from '@react-native-async-storage/async-storage';

  type AuthContextType = {
    isLoggedIn: boolean | null;
    login: () => Promise<void>;
    logout: () => Promise<void>;
  };

  const AuthContext = createContext<AuthContextType | undefined>(undefined);

  export function AuthProvider({ children }: { children: ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

    useEffect(() => {
      checkAuth();
    }, []);

    const checkAuth = async () => {
      try {
        const user = await AsyncStorage.getItem('user');
        setIsLoggedIn(!!user);
      } catch {
        setIsLoggedIn(false);
      }
    };

    const login = async () => {
      setIsLoggedIn(true);
    };

    const logout = async () => {
      await AsyncStorage.removeItem('user');
      setIsLoggedIn(false);
    };

    return (
      <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
        {children}
      </AuthContext.Provider>
    );
  }

  export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
      throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
  }