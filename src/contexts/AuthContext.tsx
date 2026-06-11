import React, { createContext, useState, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiUrl } from '../config/api';

interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'professional' | 'facility';
  credential?: string;
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

type StoredUser = User & {
  password: string;
  phone?: string;
  city?: string;
  region?: string;
  facility_name?: string;
};

const DUMMY_USERS_FILE_KEY = 'dummyUsers.json';
const AUTH_TOKEN_KEY = 'authToken';
const CURRENT_USER_KEY = 'currentUser';

const readDummyUsers = async (): Promise<StoredUser[]> => {
  const usersFile = await AsyncStorage.getItem(DUMMY_USERS_FILE_KEY);
  return usersFile ? JSON.parse(usersFile) : [];
};

const writeDummyUsers = async (users: StoredUser[]) => {
  await AsyncStorage.setItem(DUMMY_USERS_FILE_KEY, JSON.stringify(users));
};

const toPublicUser = ({ password: _password, ...user }: StoredUser): User => user;

const createJsonResponse = (data: any, ok = true, status = 200) =>
  ({
    ok,
    status,
    json: async () => data,
  } as Response);

const fetchApi = async (path: string, options?: RequestInit) => {
  try {
    return await fetch(apiUrl(path), options);
  } catch {
    throw new Error('Cannot connect to the backend API. Make sure the web backend is running on port 3001.');
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Check if user is already logged in
  React.useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const currentUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
        if (currentUser) {
          setUser(JSON.parse(currentUser));
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      try {
        const users = await readDummyUsers();
        const matchedUser = users.find(
          (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
        );

        if (!matchedUser) {
          throw new Error('Invalid email or password');
        }

        const publicUser = toPublicUser(matchedUser);
        await AsyncStorage.setItem(AUTH_TOKEN_KEY, `dummy-token-${publicUser.id}`);
        await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser));
        setUser(publicUser);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const register = useCallback(
    async (data: any) => {
      setLoading(true);
      try {
        const users = await readDummyUsers();
        const normalizedEmail = data.email.trim().toLowerCase();
        const userExists = users.some((item) => item.email.toLowerCase() === normalizedEmail);

        if (userExists) {
          throw new Error('A user with this email already exists');
        }

        const newUser: StoredUser = {
          id: Date.now().toString(),
          email: normalizedEmail,
          password: data.password,
          full_name: data.full_name.trim(),
          role: data.role,
          credential: data.role === 'professional' ? data.credential : undefined,
          verified: true,
          phone: data.phone,
          city: data.city,
          region: data.region,
          facility_name: data.facility_name,
        };

        await writeDummyUsers([...users, newUser]);

        const publicUser = toPublicUser(newUser);
        await AsyncStorage.setItem(AUTH_TOKEN_KEY, `dummy-token-${publicUser.id}`);
        await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser));
        setUser(publicUser);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, CURRENT_USER_KEY]);
    setUser(null);
  }, []);

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      if (url === '/api/stats') {
        return createJsonResponse({
          openShifts: 12,
          jobPostings: 6,
          professionals: 34,
        });
      }

      if (url === '/api/auth/me') {
        const users = await readDummyUsers();
        const activeUser = user ? users.find((item) => item.id === user.id) : null;

        return createJsonResponse({
          ...user,
          profile: {
            credential: activeUser?.credential,
            city: activeUser?.city,
            applications_count: 0,
            rating: 'N/A',
            reviews_count: 0,
          },
        });
      }

      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      return fetchApi(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
    },
    [user],
  );

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
