import { useState } from "react";
import { UserContext } from "./UserContext.jsx";
import axios from "axios";

export default function UserProvider({ children }) {
  const userFromStorage = sessionStorage.getItem("user");
  const [user, setUser] = useState(
    userFromStorage ? JSON.parse(userFromStorage) : { email: "", password: "" }
  );

  const config = {
    headers: { "Content-Type": "application/json" },
  };

  // --- SIGN UP ---
  const signUp = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/signup`,
        { user }, 
        config
      );

      setUser({ email: "", password: "" });

      return response; 
    } catch (error) {
      console.error("Signup error:", error);
      throw error.response?.data || error; 
    }
  };

  // --- SIGN IN ---
  const signIn = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/signin`,
        { user }, 
        config
      );

      setUser(response.data);
      sessionStorage.setItem("user", JSON.stringify(response.data));

      return response;
    } catch (error) {
      console.error("Signin error:", error);
      throw error.response?.data || error;
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, signUp, signIn }}>
      {children}
    </UserContext.Provider>
  );
}