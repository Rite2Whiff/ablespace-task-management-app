"use client";
import { User } from "@/types/user";
import axios from "axios";
import { createContext, useContext, useState } from "react";
import { useLoading } from "./loadingContext";
type AuthContext = {
  user: User[] | [];
  googleAuth: (googleToken: string) => Promise<void>;
};

const AuthContext = createContext<AuthContext | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setLoading } = useLoading();
  const [user, setUser] = useState<User[] | []>([]);

  async function googleAuth(googleToken: string) {
    const response = await axios.post("http://localhost:3001/user/auth", {
      token: googleToken,
    });
    console.log("this function ran");
    console.log(response);
    setUser(response.data.user);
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
