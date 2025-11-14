import { useState, useMemo } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Stack, Tabs, Tab } from '@mui/material';
import RecetasList from '../components/recetas/RecetasList';
import SearchBar from '../components/recetas/SearchBar';
import FiltrosRecetas from '../components/recetas/FiltrosRecetas';
import RecetaModal from '../components/recetas/RecetaModal';
import { useRecetas } from '../contexts/RecetasContext';
import { useFavoritos } from '../contexts/FavoritosContext';

export default function RecetasListPage() {
  const { recetas, isLoading } = useRecetas();
  const { favoritos } = useFavoritos();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');
  const [dificultadFiltro, setDificultadFiltro] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [modalReceta, setModalReceta] = useState(null);

  // Obtener categorías y dificultades únicas
  const categorias = useMemo(() => {
    return [...new Set(recetas.map(r => r.categoria).filter(Boolean))];
  }, [recetas]);

  const dificultades = useMemo(() => {
    return [...new Set(recetas.map(r => r.dificultad))];
  }, [recetas]);

  // Filtrar recetas
  const recetasFiltradas = useMemo(() => {
    let resultado = recetas;

    // Filtrar por favoritos si está en esa pestaña
    if (tabValue === 1) {
      resultado = resultado.filter(r => favoritos.includes(r.id));
    }

    // Filtrar por búsqueda
    if (searchTerm) {
      resultado = resultado.filter(r =>
        r.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (categoriaFiltro) {
      resultado = resultado.filter(r => r.categoria === categoriaFiltro);
    }

    // Filtrar por dificultad
    if (dificultadFiltro) {
      resultado = resultado.filter(r => r.dificultad === dificultadFiltro);
    }

    return resultado;
  }, [recetas, searchTerm, categoriaFiltro, dificultadFiltro, tabValue, favoritos]);

  const handleOpenModal = (receta) => {
    setModalReceta(receta);
  };

  const handleCloseModal = () => {
    setModalReceta(null);
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (recetas.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="info">No hay recetas disponibles en este momento.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Encabezado */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: '#D84315',
            mb: 2
          }}
        >
          🍳 Nuestras Recetas
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            maxWidth: 600,
            mx: 'auto'
          }}
        >
          Descubre una variedad de deliciosas recetas de cocina para todos los gustos y niveles de dificultad.
        </Typography>
      </Box>

      {/* Tabs: Todas / Favoritas */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} centered>
          <Tab label={`Todas las Recetas (${recetas.length})`} />
          <Tab label={`Mis Favoritas (${favoritos.length})`} />
        </Tabs>
      </Box>

      {/* Buscador */}
      <Box sx={{ mb: 3 }}>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </Box>

      {/* Filtros */}
      <Box sx={{ mb: 4 }}>
        <FiltrosRecetas
          categoria={categoriaFiltro}
          dificultad={dificultadFiltro}
          onCategoriaChange={setCategoriaFiltro}
          onDificultadChange={setDificultadFiltro}
          categorias={categorias}
          dificultades={dificultades}
        />
      </Box>

      {/* Resultados */}
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary">
          {recetasFiltradas.length} receta{recetasFiltradas.length !== 1 ? 's' : ''} encontrada{recetasFiltradas.length !== 1 ? 's' : ''}
        </Typography>
        
        {recetasFiltradas.length === 0 ? (
          <Alert severity="info">
            No se encontraron recetas con los filtros aplicados.
          </Alert>
        ) : (
          <RecetasList recetas={recetasFiltradas} onOpenModal={handleOpenModal} />
        )}
      </Stack>

      {/* Modal de detalle */}
      <RecetaModal
        open={!!modalReceta}
        onClose={handleCloseModal}
        receta={modalReceta}
      />
    </Container>
  );
}
