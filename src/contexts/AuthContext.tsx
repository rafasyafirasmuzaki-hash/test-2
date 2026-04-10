import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface SimpleUser {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: SimpleUser | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: any }>;
  signUpWithEmail: (email: string, password: string, name?: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "smanti_auth_user";
const USERS_KEY = "smanti_registered_users";

interface StoredUser {
  id: string;
  email: string;
  name: string;
  password: string;
}

const getRegisteredUsers = (): StoredUser[] => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveRegisteredUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<SimpleUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const users = getRegisteredUsers();
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { error: { message: "Email atau password salah!" } };
    }
    const loggedIn: SimpleUser = { id: found.id, email: found.email, name: found.name };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedIn));
    setUser(loggedIn);
    return { error: null };
  };

  const signUpWithEmail = async (email: string, password: string, name?: string) => {
    const users = getRegisteredUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { error: { message: "Email sudah terdaftar!" } };
    }
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      email,
      name: name || email.split("@")[0],
      password,
    };
    saveRegisteredUsers([...users, newUser]);
    const loggedIn: SimpleUser = { id: newUser.id, email: newUser.email, name: newUser.name };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedIn));
    setUser(loggedIn);
    return { error: null };
  };

  const signOut = async () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithEmail, signUpWithEmail, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
