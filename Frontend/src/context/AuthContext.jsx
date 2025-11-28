import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("userInfo");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Handle case where stored data might be wrapped in { success: true, user: {...} }
        setUser(parsedUser.user || parsedUser);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("userInfo");
      }
    }
  }, []);

  // Save user to localStorage on login/register
  const login = (userData) => {
    // Ensure we're storing the user object, not wrapped data
    const userToStore = userData.user || userData;
    localStorage.setItem("userInfo", JSON.stringify(userToStore));
    setUser(userToStore);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy use
export const useAuth = () => useContext(AuthContext);