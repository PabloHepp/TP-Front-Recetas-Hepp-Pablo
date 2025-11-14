import { AppBar, Toolbar, Typography, Container, Box, IconButton, Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useTheme } from '../../contexts/ThemeContext';

export default function Navbar() {
  const { mode, toggleTheme } = useTheme();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: mode === 'light' ? '#D84315' : undefined }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <RestaurantIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 'bold',
              color: '#fff',
              textDecoration: 'none',
              cursor: 'pointer',
              flexGrow: 1,
              '&:hover': {
                opacity: 0.9
              }
            }}
            component={Link}
            to="/"
          >
            🍽️ Recetas de Cocina
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <Typography
              component={Link}
              to="/"
              sx={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 500,
                '&:hover': {
                  opacity: 0.8
                },
                cursor: 'pointer'
              }}
            >
              Inicio
            </Typography>
            <Typography
              component={Link}
              to="/recetas"
              sx={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 500,
                '&:hover': {
                  opacity: 0.8
                },
                cursor: 'pointer'
              }}
            >
              Recetas
            </Typography>
            <Tooltip title={`Cambiar a modo ${mode === 'light' ? 'oscuro' : 'claro'}`}>
              <IconButton onClick={toggleTheme} color="inherit">
                {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
