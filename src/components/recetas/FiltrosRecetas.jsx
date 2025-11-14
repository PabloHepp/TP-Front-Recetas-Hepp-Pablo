import { Stack, FormControl, InputLabel, Select, MenuItem, Chip } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function FiltrosRecetas({ categoria, dificultad, onCategoriaChange, onDificultadChange, categorias, dificultades }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
      <Chip icon={<FilterListIcon />} label="Filtros:" color="primary" variant="outlined" />
      
      <FormControl fullWidth sx={{ minWidth: 200 }}>
        <InputLabel>Categoría</InputLabel>
        <Select
          value={categoria}
          label="Categoría"
          onChange={(e) => onCategoriaChange(e.target.value)}
        >
          <MenuItem value="">Todas</MenuItem>
          {categorias.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth sx={{ minWidth: 200 }}>
        <InputLabel>Dificultad</InputLabel>
        <Select
          value={dificultad}
          label="Dificultad"
          onChange={(e) => onDificultadChange(e.target.value)}
        >
          <MenuItem value="">Todas</MenuItem>
          {dificultades.map((dif) => (
            <MenuItem key={dif} value={dif}>{dif}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
}
