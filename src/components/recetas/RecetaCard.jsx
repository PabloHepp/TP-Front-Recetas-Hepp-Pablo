import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Stack,
  Chip,
  IconButton,
  Box
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavoritos } from '../../contexts/FavoritosContext';

export default function RecetaCard({ receta, onOpenModal }) {
  const navigate = useNavigate();
  const { esFavorito, toggleFavorito } = useFavoritos();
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

  const handleVerReceta = () => {
    if (onOpenModal) {
      onOpenModal(receta);
    } else {
      navigate(`/recetas/${receta.id}`);
    }
  };

  const handleToggleFavorito = (e) => {
    e.stopPropagation();
    toggleFavorito(receta.id);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease-in-out',
        position: 'relative',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: 6
        }
      }}
    >
      {/* Botón de favorito superpuesto */}
      <IconButton
        onClick={handleToggleFavorito}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 1,
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 1)',
          }
        }}
      >
        {isFavorito ? (
          <FavoriteIcon sx={{ color: '#E91E63' }} />
        ) : (
          <FavoriteBorderIcon />
        )}
      </IconButton>

      <CardMedia
        component="img"
        height="220"
        image={receta.imagen}
        alt={receta.titulo}
        sx={{
          objectFit: 'cover'
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
          {receta.titulo}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {receta.descripcion}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
          <Chip
            icon={<AccessTimeIcon />}
            label={receta.tiempoPreparacion}
            size="small"
            variant="outlined"
          />
          <Chip
            label={receta.dificultad}
            size="small"
            color={getDificultadColor(receta.dificultad)}
            variant="filled"
          />
        </Stack>
        <Stack direction="row" spacing={1}>
          <Chip
            icon={<PeopleIcon />}
            label={`${receta.porciones} porciones`}
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>
      <CardActions sx={{ pt: 0 }}>
        <Button
          size="small"
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: '#D84315',
            '&:hover': {
              backgroundColor: '#BF360C'
            }
          }}
          onClick={handleVerReceta}
        >
          Ver Receta
        </Button>
      </CardActions>
    </Card>
  );
}
