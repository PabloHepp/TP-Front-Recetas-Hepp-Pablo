import { createContext, useContext, useState, useEffect } from 'react';

const FavoritosContext = createContext(null);

export const FavoritosProvider = ({ children }) => {
  const [favoritos, setFavoritos] = useState(() => {
    // Cargar favoritos desde localStorage al inicio
    const saved = localStorage.getItem('recetas_favoritas');
    return saved ? JSON.parse(saved) : [];
  });

  // Guardar en localStorage cada vez que cambian los favoritos
  useEffect(() => {
    localStorage.setItem('recetas_favoritas', JSON.stringify(favoritos));
  }, [favoritos]);

  const toggleFavorito = (recetaId) => {
    setFavoritos(prev => {
      if (prev.includes(recetaId)) {
        return prev.filter(id => id !== recetaId);
      } else {
        return [...prev, recetaId];
      }
    });
  };

  const esFavorito = (recetaId) => {
    return favoritos.includes(recetaId);
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito, esFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};

export const useFavoritos = () => {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error('useFavoritos debe ser usado dentro de un FavoritosProvider');
  }
  return context;
};
