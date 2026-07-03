import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      // Backend API will be connected later
      setUser({
        id: 1,
        name: "Parth",
        email,
      });

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      // Backend API will be connected later
      setUser({
        id: 1,
        name,
        email,
      });

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};