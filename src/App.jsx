import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import RecetasListPage from './pages/RecetasListPage';
import RecetaDetallePage from './pages/RecetaDetallePage';
import NotFoundPage from './pages/NotFoundPage';
import { RecetasProvider } from './contexts/RecetasContext';
import { FavoritosProvider } from './contexts/FavoritosContext';
import { ThemeProvider } from './contexts/ThemeContext';
import './print.css';

function App() {
  return (
    <ThemeProvider>
      <CssBaseline />
      <RecetasProvider>
        <FavoritosProvider>
          <Router>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Box component="main" sx={{ flexGrow: 1 }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/recetas" element={<RecetasListPage />} />
                  <Route path="/recetas/:id" element={<RecetaDetallePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Box>
              <Footer />
            </Box>
          </Router>
        </FavoritosProvider>
      </RecetasProvider>
    </ThemeProvider>
  );
}

export default App;
