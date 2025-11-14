import { Grid } from '@mui/material';
import RecetaCard from './RecetaCard';

export default function RecetasList({ recetas, onOpenModal }) {
  return (
    <Grid container spacing={3}>
      {recetas.map((receta) => (
        <Grid item xs={12} sm={6} md={4} key={receta.id}>
          <RecetaCard receta={receta} onOpenModal={onOpenModal} />
        </Grid>
      ))}
    </Grid>
  );
}
