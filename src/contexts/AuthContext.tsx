// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import { User, AuthState } from '@/types';
// import { getCurrentUser, setCurrentUser, getUserByEmail, createUser } from '@/lib/storage';

// interface AuthContextType extends AuthState {
//   login: (email: string, password: string) => { success: boolean; error?: string };
//   register: (data: { email: string; password: string; name: string; phone: string }) => { success: boolean; error?: string };
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [authState, setAuthState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isAdmin: false,
//   });

//   useEffect(() => {
//     const user = getCurrentUser();
//     if (user) {
//       setAuthState({
//         user,
//         isAuthenticated: true,
//         isAdmin: user.isAdmin,
//       });
//     }
//   }, []);

//   const login = (email: string, password: string) => {
//     const user = getUserByEmail(email);
    
//     if (!user) {
//       return { success: false, error: 'User not found. Please register first.' };
//     }
    
//     if (user.password !== password) {
//       return { success: false, error: 'Invalid password. Please try again.' };
//     }

//     setCurrentUser(user);
//     setAuthState({
//       user,
//       isAuthenticated: true,
//       isAdmin: user.isAdmin,
//     });
    
//     return { success: true };
//   };

//   const register = (data: { email: string; password: string; name: string; phone: string }) => {
//     const existingUser = getUserByEmail(data.email);
    
//     if (existingUser) {
//       return { success: false, error: 'Email already registered. Please login.' };
//     }

//     const newUser = createUser(data);
//     setCurrentUser(newUser);
//     setAuthState({
//       user: newUser,
//       isAuthenticated: true,
//       isAdmin: false,
//     });
    
//     return { success: true };
//   };

//   const logout = () => {
//     setCurrentUser(null);
//     setAuthState({
//       user: null,
//       isAuthenticated: false,
//       isAdmin: false,
//     });
//   };

//   return (
//     <AuthContext.Provider value={{ ...authState, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }



import React, { createContext, useContext, useState,useEffect, ReactNode } from "react";
import axios from "axios";
import { User, AuthState } from "@/types";

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { email: string; password: string; name: string; phone: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = "http://localhost:8082/api/users";

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [authState, setAuthState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isAdmin: false,
//   });



//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (storedUser) {
//       const user = JSON.parse(storedUser);

//       setAuthState({
//         user,
//         isAuthenticated: true,
//         isAdmin: user.isAdmin || false,
//       });
//     }
//   }, []);



export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      return {
        user,
        isAuthenticated: true,
        isAdmin: user.isAdmin || false,
      };
    }

    return {
      user: null,
      isAuthenticated: false,
      isAdmin: false,
    };
  });




  // ⭐ LOGIN FROM BACKEND
  const login = async (email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });

      console.log("login response: ",res.data);

      const user = res.data;

      setAuthState({
        user,
        isAuthenticated: true,
        isAdmin: user.isAdmin,
      });

      localStorage.setItem("user", JSON.stringify(user));

      return { success: true };
    } catch (err) {
      return { success: false, error: "Invalid email or password" };
    }
  };

  // ⭐ REGISTER FROM BACKEND
  const register = async (data: { email: string; password: string; name: string; phone: string }) => {
    try {
      const res = await axios.post(`${API_URL}/register`, data);

      const user = res.data;

      setAuthState({
        user,
        isAuthenticated: true,
        isAdmin: false,
      });

      localStorage.setItem("user", JSON.stringify(user));

      return { success: true };
    } catch (err) {
      return { success: false, error: "Registration failed" };
    }
  };


//   const register = async (data: { email: string; password: string; name: string; phone: string }) => {
//   try {
//     // Step 1: Save user in DB
//     await axios.post(`${API_URL}/register`, data);

//     // Step 2: Automatically login
//     return await login(data.email, data.password);

//   } catch (err) {
//     return { success: false, error: "Registration failed" };
//   }
// };

 

  const logout = () => {
    localStorage.removeItem("user");
    setAuthState({
      user: null,
      isAuthenticated: false,
      isAdmin: false,
    });
  };



 

  return (
    <AuthContext.Provider value={{ ...authState, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}






























// import { createContext, useContext, useState, ReactNode } from "react";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   isAdmin: boolean;
// }

// interface AuthContextType {
//   user: User | null;
//   login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
//   register: (data: { name: string; email: string; phone: string; password: string }) => Promise<{ success: boolean; error?: string }>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(JSON.parse(localStorage.getItem("user") || "null"));

//   const login = async (email: string, password: string) => {
//     try {
//       const res = await fetch("http://localhost:8082/api/users/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });
//       if (!res.ok) throw new Error("Invalid credentials");
//       const data = await res.json();
//       setUser(data);
//       localStorage.setItem("user", JSON.stringify(data));
//       return { success: true };
//     } catch (err: any) {
//       return { success: false, error: err.message };
//     }
//   };

//   const register = async (data: { name: string; email: string; phone: string; password: string }) => {
//     try {
//       const res = await fetch("http://localhost:8082/api/users/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!res.ok) throw new Error("Registration failed");
//       const userData = await res.json();
//       setUser(userData);
//       localStorage.setItem("user", JSON.stringify(userData));
//       return { success: true };
//     } catch (err: any) {
//       return { success: false, error: err.message };
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };






// import { createContext, useContext, useState, ReactNode } from "react";
// import { User, AuthState } from "@/types";

// interface AuthContextType extends AuthState {
//   login: (user: User) => void;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [state, setState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isAdmin: false,
//   });

//   const login = (user: User) => {
//     setState({
//       user,
//       isAuthenticated: true,
//       isAdmin: user.isAdmin,
//     });
//     localStorage.setItem("user", JSON.stringify(user));
//   };

//   const logout = () => {
//     setState({
//       user: null,
//       isAuthenticated: false,
//       isAdmin: false,
//     });
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ ...state, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };






// import { createContext, useContext, useState, ReactNode } from "react";
// import { User, AuthState } from "@/types";

// interface AuthContextType extends AuthState {
//   login: (user: User) => void;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [state, setState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isAdmin: false,
//   });

//   const login = (user: User) => {
//     setState({
//       user,
//       isAuthenticated: true,
//       isAdmin: user.isAdmin,
//     });
//     localStorage.setItem("user", JSON.stringify(user));
//   };

//   const logout = () => {
//     setState({ user: null, isAuthenticated: false, isAdmin: false });
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ ...state, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };