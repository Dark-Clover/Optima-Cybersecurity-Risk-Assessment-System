import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { currentUser } from '../data/mockData';
import { demoLogger } from '../utils/demoLogger';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('optima_user');
    const storedToken = localStorage.getItem('optima_token');
    
    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('optima_user');
        localStorage.removeItem('optima_token');
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Log authentication attempt
    demoLogger.auth.loginAttempt(email);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Demo credentials (for evaluators)
    const validCredentials = [
      { email: 'admin@optima.com', password: 'admin123' },
      { email: 'john.doe@optima.com', password: 'demo123' },
      { email: 'memonazia020@gmail.com', password: 'demo' }
    ];

    const isValid = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (isValid) {
      // Generate fake JWT token (just for show)
      const fakeToken = btoa(JSON.stringify({
        sub: currentUser.id,
        email: currentUser.email,
        role: currentUser.role,
        iat: Date.now(),
        exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
      }));

      // Update last login
      const loginUser = { ...currentUser, lastLogin: new Date().toISOString() };

      // Store in localStorage
      localStorage.setItem('optima_user', JSON.stringify(loginUser));
      localStorage.setItem('optima_token', fakeToken);
      localStorage.setItem('optima_login_time', new Date().toISOString());

      setUser(loginUser);

      // Log successful authentication with detailed info
      demoLogger.auth.loginSuccess(fakeToken, loginUser);

      return true;
    }

    // Log failed authentication
    demoLogger.auth.loginFailure(email);
    return false;
  };

  const logout = () => {
    // Log logout event
    demoLogger.auth.logout();

    localStorage.removeItem('optima_user');
    localStorage.removeItem('optima_token');
    localStorage.removeItem('optima_login_time');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

