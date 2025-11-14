import { Container, Typography, Button, Box, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import HomeIcon from '@mui/icons-material/Home';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          backgroundColor: '#FFF3E0',
          boxShadow: 3
        }}
      >
        <SentimentDissatisfiedIcon sx={{ fontSize: 100, color: '#D84315', mb: 3 }} />
        
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#D84315' }}>
          404
        </Typography>
        
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          ¡Ups! Receta no encontrada
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Lo sentimos, la receta que buscas no existe o fue removida de nuestra colección.
          Tal vez quieras explorar otras deliciosas opciones.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/')}
            sx={{
              backgroundColor: '#D84315',
              '&:hover': {
                backgroundColor: '#BF360C'
              }
            }}
          >
            Ir al Inicio
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => navigate('/recetas')}
            sx={{
              borderColor: '#D84315',
              color: '#D84315',
              '&:hover': {
                borderColor: '#BF360C',
                backgroundColor: 'rgba(216, 67, 21, 0.08)'
              }
            }}
          >
            Ver Recetas
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
