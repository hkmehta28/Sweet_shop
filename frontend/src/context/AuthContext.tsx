import React, { createContext, useContext, useState, useEffect } from 'react';


interface User {
  id: number;
  email: string;
  role: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  // Prioritize admin_token from sessionStorage (for Admin tab), then token from localStorage (for User tab)
  const [token, setToken] = useState<string | null>(
    sessionStorage.getItem('admin_token') || localStorage.getItem('token')
  );

  useEffect(() => {
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            console.log('Restoring User from Token:', payload);
            setUser({ id: payload.userId, role: payload.role, email: '', name: payload.name }); 
        } catch (e) {
            console.error('Failed to decode token:', e);
            // Don't auto-logout here blindly, or we might clear the wrong thing. 
            // Better to just set user/token null locally for invalid tokens.
            setToken(null);
            setUser(null);
        }
    }
  }, [token]);

  const login = (newToken: string, newUser: User) => {
    if (newUser.role === 'ADMIN') {
        sessionStorage.setItem('admin_token', newToken);
        // Do NOT touch localStorage. Allows User session in other tabs to survive.
    } else {
        localStorage.setItem('token', newToken);
        // Ensure this tab doesn't have a lingering admin session confusing it/us.
        // Since sessionStorage is per-tab, clearing it here is safe and correct for THIS tab acting as a User.
        sessionStorage.removeItem('admin_token');
    }
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    // Conditional Logout based on current User Role
    if (user?.role === 'ADMIN') {
        sessionStorage.removeItem('admin_token');
        // Do NOT touch localStorage 'token'
    } else {
        // Assume default is User
        localStorage.removeItem('token');
        // Safe to clear sessionStorage in this tab too, just in case
        sessionStorage.removeItem('admin_token');
    }
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
