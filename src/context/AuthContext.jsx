
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function register(name, email, password) {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const exists = users.find(
      (item) => item.email === email
    );

    if (exists) {
      return "Email already registered";
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    return "success";
  }

  function login(email, password) {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const foundUser = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );

    if (foundUser) {
      const loggedUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      };

      setUser(loggedUser);

      localStorage.setItem(
        "loggedUser",
        JSON.stringify(loggedUser)
      );

      return true;
    }

    return false;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("loggedUser");
  }

  return (
    <AuthContext.Provider
      value={{ user, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
