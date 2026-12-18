
import { createContext, useContext, useState } from "react";

// 1. Create the authentication context
const AuthContext = createContext(null);

// 2. Create the provider
export const AuthProvider = ({ children }) => {

  // 3. Maintain the logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 4. Login function
  const login = (userData, token) => {
    sessionStorage.setItem("user", JSON.stringify(userData));
    sessionStorage.setItem("token", token);

    
    setUser(userData);
  };

  // 5. Logout function
  const logout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");

    setUser(null);
  };

  // 6. Provide authentication information
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 7. Custom hook to access authentication context
export const useAuth = () => {
  return useContext(AuthContext);
};
