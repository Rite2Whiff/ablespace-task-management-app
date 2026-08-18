"use client";
import { User } from "@/types/user";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { useLoading } from "./loadingContext";
type AuthContext = {
  user: User | null;
  googleAuth: (googleToken: string) => Promise<void>;
};

const AuthContext = createContext<AuthContext | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setLoading } = useLoading();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function getMe() {
      const response = await axios.get("http://localhost:3001/user/me", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      console.log(response);
      setUser(response.data.user);
      setLoading(false);
    }

    getMe();
  }, [setLoading]);

  async function googleAuth(googleToken: string) {
    const response = await axios.post("http://localhost:3001/user/auth", {
      token: googleToken,
    });

    setUser(response.data.user);
    localStorage.setItem("token", response.data.token);
    setLoading(false);
  }

  return (
    <AuthContext.Provider value={{ user, googleAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("You must use useAuth within the AuthProvider");
  }

  return context;
}
