import { Container, Typography, Box, Button, Stack, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { PageTransition, FadeIn, SlideUp } from '../components/animations/Animations';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #D84315 0%, #FF6F00 100%)',
          color: '#fff',
          py: 10,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 'bold', mb: 3 }}
          >
            🍽️ Bienvenido a Recetas de Cocina
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.95 }}>
            Descubre las mejores recetas del mundo, desde platos sencillos hasta creaciones gourmet.
            Tu próxima obra maestra culinaria te espera.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/recetas')}
            sx={{
              backgroundColor: '#fff',
              color: '#D84315',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            Explorar Recetas
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 'bold', textAlign: 'center', mb: 6 }}
        >
          ¿Qué puedes hacer aquí?
        </Typography>
        
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} sx={{ mb: 6 }}>
          <SlideUp delay={0.1}>
            <Paper
              sx={{
                flex: 1,
                p: 4,
                textAlign: 'center',
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 4
                }
              }}
            >
              <RestaurantMenuIcon sx={{ fontSize: 60, color: '#D84315', mb: 2 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Recetas Variadas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Explora una amplia colección de recetas de diferentes culturas y niveles de dificultad.
              </Typography>
            </Paper>
          </SlideUp>

          <SlideUp delay={0.2}>
            <Paper
              sx={{
                flex: 1,
                p: 4,
                textAlign: 'center',
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 4
                }
              }}
            >
              <MenuBookIcon sx={{ fontSize: 60, color: '#FF6F00', mb: 2 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Instrucciones Detalladas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Cada receta incluye ingredientes precisos y pasos claros para que cocines como un profesional.
              </Typography>
            </Paper>
          </SlideUp>

          <SlideUp delay={0.3}>
            <Paper
              sx={{
                flex: 1,
                p: 4,
                textAlign: 'center',
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 4
                }
              }}
            >
              <FavoriteIcon sx={{ fontSize: 60, color: '#E91E63', mb: 2 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Guarda tus Favoritas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Marca tus recetas favoritas y accede a ellas rápidamente cuando las necesites.
              </Typography>
            </Paper>
          </SlideUp>
        </Stack>

        {/* About Section */}
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
            Sobre esta aplicación
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto', mb: 3 }}>
            Esta aplicación fue creada para amantes de la cocina que buscan inspiración y guía en sus preparaciones diarias.
            Desde recetas clásicas italianas hasta sabores exóticos de Tailandia y México, encontrarás opciones para todos los gustos.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Cada receta está cuidadosamente documentada con información de tiempo de preparación, dificultad, porciones,
            ingredientes detallados y pasos a seguir. ¡Empieza a cocinar hoy mismo!
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/recetas')}
            sx={{
              borderColor: '#D84315',
              color: '#D84315',
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 'bold',
              '&:hover': {
                borderColor: '#BF360C',
                backgroundColor: 'rgba(216, 67, 21, 0.08)'
              }
            }}
          >
            Ver Todas las Recetas
          </Button>
        </Box>
      </Container>
    </Box>
    </PageTransition>
  );
}
