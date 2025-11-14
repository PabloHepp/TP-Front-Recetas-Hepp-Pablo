import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Stack,
  Box,
  Paper
} from '@mui/material';

export default function IngredientesList({ ingredientes }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
        📝 Ingredientes
      </Typography>
      <List sx={{ width: '100%' }}>
        {ingredientes.map((ingrediente, index) => (
          <ListItem
            key={index}
            sx={{
              py: 1.5,
              borderBottom: index !== ingredientes.length - 1 ? '1px solid #e0e0e0' : 'none'
            }}
          >
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                width: '100%',
                alignItems: 'center'
              }}
            >
              <Box
                sx={{
                  minWidth: 60,
                  fontWeight: 'bold',
                  color: '#D84315',
                  textAlign: 'right'
                }}
              >
                {ingrediente.cantidad} {ingrediente.unidad}
              </Box>
              <Typography variant="body1" sx={{ flexGrow: 1 }}>
                {ingrediente.nombre}
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
