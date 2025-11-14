import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Stack,
  Chip,
  Button,
  Divider,
  Box,
  Card,
  CardMedia,
  CircularProgress,
  Alert,
  IconButton,
  Snackbar
} from '@mui/material';
import { useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShareIcon from '@mui/icons-material/Share';
import PrintIcon from '@mui/icons-material/Print';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import IngredientesList from '../components/recetas/IngredientesList';
import RecetaRating from '../components/recetas/RecetaRating';
import { useRecetas } from '../contexts/RecetasContext';
import { useFavoritos } from '../contexts/FavoritosContext';

export default function RecetaDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecetaById, isLoading } = useRecetas();
  const { esFavorito, toggleFavorito } = useFavoritos();
  const receta = getRecetaById(id);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const isFavorito = receta ? esFavorito(receta.id) : false;

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setSnackbarOpen(true);
    } catch (err) {
      console.error('Error al copiar:', err);
      alert('No se pudo copiar el link');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleToggleFavorito = () => {
    if (receta) {
      toggleFavorito(receta.id);
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!receta) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          La receta no fue encontrada.
        </Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/recetas')}
          sx={{
            backgroundColor: '#D84315',
            '&:hover': {
              backgroundColor: '#BF360C'
            }
          }}
        >
          Volver al Listado
        </Button>
      </Container>
    );
  }

  const getDificultadColor = (dificultad) => {
    switch (dificultad) {
      case 'Fácil':
        return 'success';
      case 'Media':
        return 'warning';
      case 'Difícil':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }} className="receta-detalle-print">
      {/* Botones de acción */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/recetas')}
          sx={{
            color: '#D84315',
            textTransform: 'none',
            fontSize: '1rem',
            '&:hover': {
              backgroundColor: 'rgba(216, 67, 21, 0.08)'
            }
          }}
          className="no-print"
        >
          Volver al Listado
        </Button>
        
        <Stack direction="row" spacing={1} className="no-print">
          <IconButton onClick={handleToggleFavorito} color="error">
            {isFavorito ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton onClick={handleShare} color="primary">
            <ShareIcon />
          </IconButton>
          <IconButton onClick={handlePrint} color="primary">
            <PrintIcon />
          </IconButton>
        </Stack>
      </Stack>

      {/* Imagen destacada */}
      <Card
        sx={{
          mb: 4,
          boxShadow: 3,
          borderRadius: 2,
          overflow: 'hidden'
        }}
      >
        <CardMedia
          component="img"
          height="400"
          image={receta.imagen}
          alt={receta.titulo}
          sx={{
            objectFit: 'cover',
            width: '100%'
          }}
        />
      </Card>

      {/* Título y Descripción */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          {receta.titulo}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', mb: 2 }}>
          {receta.descripcion}
        </Typography>

        {/* Rating */}
        <Box sx={{ mb: 3 }} className="no-print">
          <RecetaRating recetaId={receta.id} />
        </Box>

        {/* Información General */}
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 2 }}>
          <Chip
            icon={<AccessTimeIcon />}
            label={receta.tiempoPreparacion}
            size="medium"
            variant="outlined"
            sx={{ py: 3, px: 2 }}
          />
          <Chip
            label={receta.dificultad}
            size="medium"
            color={getDificultadColor(receta.dificultad)}
            variant="filled"
            sx={{ py: 3, px: 2 }}
          />
          <Chip
            icon={<PeopleIcon />}
            label={`${receta.porciones} porciones`}
            size="medium"
            variant="outlined"
            sx={{ py: 3, px: 2 }}
          />
          {receta.categoria && (
            <Chip
              label={receta.categoria}
              size="medium"
              sx={{
                backgroundColor: '#FFE0B2',
                py: 3,
                px: 2,
                fontWeight: 'bold'
              }}
            />
          )}
        </Stack>
      </Paper>

      {/* Ingredientes */}
      <Box sx={{ mb: 4 }}>
        <IngredientesList ingredientes={receta.ingredientes} />
      </Box>

      {/* Preparación */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          👨‍🍳 Modo de Preparación
        </Typography>
        <Stack spacing={2}>
          {receta.pasos.map((paso, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                gap: 2,
                pb: 2,
                borderBottom: index !== receta.pasos.length - 1 ? '1px solid #e0e0e0' : 'none'
              }}
            >
              <Box
                sx={{
                  minWidth: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: '#D84315',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}
              >
                {index + 1}
              </Box>
              <Typography variant="body1" sx={{ pt: 0.5 }}>
                {paso}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Paper>

      {/* Botón final */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/recetas')}
        variant="contained"
        sx={{
          backgroundColor: '#D84315',
          '&:hover': {
            backgroundColor: '#BF360C'
          },
          py: 1.5,
          px: 3,
          fontSize: '1rem'
        }}
        className="no-print"
      >
        Volver al Listado
      </Button>

      {/* Snackbar para confirmación de compartir */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message="¡Link copiado al portapapeles!"
      />
    </Container>
  );
}
