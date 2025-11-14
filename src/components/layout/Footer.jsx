import { Box, Container, Typography, Stack, Link, Divider } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import RestaurantIcon from '@mui/icons-material/Restaurant';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2C2C2C',
        color: '#fff',
        mt: 'auto',
        py: 4
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3}>
          {/* Logo y descripción */}
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
            <RestaurantIcon sx={{ fontSize: 32, color: '#D84315' }} />
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Recetas de Cocina
            </Typography>
          </Stack>

          <Typography variant="body2" align="center" sx={{ color: '#b0b0b0', maxWidth: 500, mx: 'auto' }}>
            Tu destino para encontrar las mejores recetas de cocina. Desde platos tradicionales hasta creaciones modernas.
          </Typography>

          <Divider sx={{ backgroundColor: '#555' }} />

          {/* Información de contacto */}
          <Box>
            <Typography variant="subtitle2" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
              Contacto
            </Typography>
            <Stack direction="row" spacing={3} justifyContent="center">
              <Link
                href="pablohepprecetas@recetas.com"
                sx={{
                  color: '#fff',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  '&:hover': { color: '#D84315' }
                }}
              >
                <EmailIcon />
                <Typography variant="body2">pablohepprecetas@recetas.com</Typography>
              </Link>
            </Stack>
          </Box>

          {/* Redes sociales */}
          <Stack direction="row" spacing={2} justifyContent="center">
            <Link
              href="https://github.com/pablohepp"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: '#fff',
                '&:hover': { color: '#D84315' }
              }}
            >
              <GitHubIcon />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: '#fff',
                '&:hover': { color: '#D84315' }
              }}
            >
              <LinkedInIcon />
            </Link>
          </Stack>

          <Divider sx={{ backgroundColor: '#555' }} />

          {/* Copyright */}
          <Typography variant="body2" align="center" sx={{ color: '#888' }}>
            © {currentYear} Recetas de Cocina. Trabajo Práctico - Programación IV - TUP 2025
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
