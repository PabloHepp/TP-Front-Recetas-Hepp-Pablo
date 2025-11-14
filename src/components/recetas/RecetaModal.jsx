import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
  Stack,
  Chip,
  Divider,
  List,
  ListItem,
  Paper,
  Tooltip,
  Snackbar
} from '@mui/material';
import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import ShareIcon from '@mui/icons-material/Share';
import PrintIcon from '@mui/icons-material/Print';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavoritos } from '../../contexts/FavoritosContext';
import RecetaRating from './RecetaRating';

export default function RecetaModal({ open, onClose, receta }) {
  const { esFavorito, toggleFavorito } = useFavoritos();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  if (!receta) return null;

  const isFavorito = esFavorito(receta.id);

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

  const handleShare = async () => {
    const url = `${window.location.origin}/recetas/${receta.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setSnackbarOpen(true);
    } catch (err) {
      console.error('Error al copiar:', err);
      alert('No se pudo copiar el link');
    }
  };

  const handlePrint = () => {
    // Abrir la página de detalle en una nueva ventana y ejecutar print
    const printWindow = window.open(`/recetas/${receta.id}`, '_blank');
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  const handleToggleFavorito = () => {
    toggleFavorito(receta.id);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          maxHeight: '90vh'
        }
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
          {receta.titulo}
        </Typography>
        <Box>
          <Tooltip title={isFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}>
            <IconButton onClick={handleToggleFavorito} color="error">
              {isFavorito ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Compartir">
            <IconButton onClick={handleShare} color="primary">
              <ShareIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Imprimir">
            <IconButton onClick={handlePrint} color="primary">
              <PrintIcon />
            </IconButton>
          </Tooltip>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent dividers>
        {/* Imagen */}
        <Box
          component="img"
          src={receta.imagen}
          alt={receta.titulo}
          sx={{
            width: '100%',
            height: 300,
            objectFit: 'cover',
            borderRadius: 2,
            mb: 3
          }}
        />

        {/* Descripción */}
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          {receta.descripcion}
        </Typography>

        {/* Rating */}
        <Box sx={{ mb: 3 }}>
          <RecetaRating recetaId={receta.id} />
        </Box>

        {/* Información */}
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 2, mb: 3 }}>
          <Chip
            icon={<AccessTimeIcon />}
            label={receta.tiempoPreparacion}
            variant="outlined"
          />
          <Chip
            label={receta.dificultad}
            color={getDificultadColor(receta.dificultad)}
            variant="filled"
          />
          <Chip
            icon={<PeopleIcon />}
            label={`${receta.porciones} porciones`}
            variant="outlined"
          />
          {receta.categoria && (
            <Chip
              label={receta.categoria}
              sx={{ backgroundColor: '#FFE0B2' }}
            />
          )}
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Ingredientes */}
        <Paper sx={{ p: 2, mb: 3, backgroundColor: 'background.default' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            📝 Ingredientes
          </Typography>
          <List dense>
            {receta.ingredientes.map((ingrediente, index) => (
              <ListItem key={index}>
                <Typography variant="body2">
                  <strong>{ingrediente.cantidad} {ingrediente.unidad}</strong> - {ingrediente.nombre}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Paper>

        {/* Pasos */}
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          👨‍🍳 Preparación
        </Typography>
        <Stack spacing={2}>
          {receta.pasos.map((paso, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 2 }}>
              <Box
                sx={{
                  minWidth: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#D84315',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  flexShrink: 0
                }}
              >
                {index + 1}
              </Box>
              <Typography variant="body2" sx={{ pt: 0.5 }}>
                {paso}
              </Typography>
            </Box>
          ))}
        </Stack>
      </DialogContent>

      {/* Snackbar para confirmación de compartir */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message="¡Link copiado al portapapeles!"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Dialog>
  );
}
