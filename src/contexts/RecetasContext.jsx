import { createContext, useContext, useEffect, useState } from "react";

const RecetasContext = createContext(null);

export const RecetasProvider = ({ children }) => {
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carga de recetas (en una app real, vendría de una API)
    const cargarRecetas = async () => {
      try {
        // Importar el JSON directamente
        const data = await import('../data/recetas.json');
        setRecetas(data.recetas);
        setIsLoading(false);
      } catch (error) {
        console.error('Error al cargar recetas:', error);
        setIsLoading(false);
      }
    };

    cargarRecetas();
  }, []);

  // Función para obtener una receta por ID
  const getRecetaById = (id) => {
    return recetas.find(receta => receta.id === parseInt(id));
  };

  return (
    <RecetasContext.Provider value={{ recetas, isLoading, getRecetaById }}>
      {children}
    </RecetasContext.Provider>
  );
};

export const useRecetas = () => {
  const context = useContext(RecetasContext);
  if (!context) {
    throw new Error('useRecetas debe ser usado dentro de un RecetasProvider');
  }
  return context;
};
