import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Fonction de connexion (simulée)
  const login = (email, password) => {
    // Simulation : si l'email et le mot de passe sont "test", on connecte l'utilisateur
    if (email === 'test@example.com' && password === 'password') {
      setUser({ userId: 101, name: 'Jean Dupont', email: email, role: 'Admin' });
      return true; // Connexion réussie
    }
    return false; // Échec de la connexion
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour facilement accéder au contexte
export const useAuth = () => {
  return useContext(AuthContext);
};