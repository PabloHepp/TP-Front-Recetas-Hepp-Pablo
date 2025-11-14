import { useState, useEffect } from 'react';
import { Rating, Typography, Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

export default function RecetaRating({ recetaId }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    // Cargar rating desde localStorage
    const saved = localStorage.getItem(`rating_${recetaId}`);
    if (saved) {
      setRating(parseFloat(saved));
    }
  }, [recetaId]);

  const handleRatingChange = (event, newValue) => {
    setRating(newValue);
    localStorage.setItem(`rating_${recetaId}`, newValue.toString());
  };

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
        Tu calificación:
      </Typography>
      <Rating
        name={`rating-${recetaId}`}
        value={rating}
        precision={0.5}
        onChange={handleRatingChange}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
        sx={{
          '& .MuiRating-iconFilled': {
            color: '#FFB400',
          },
          '& .MuiRating-iconHover': {
            color: '#FFCD3C',
          },
        }}
      />
      {rating > 0 && (
        <Typography variant="body2" color="text.secondary">
          ({rating.toFixed(1)})
        </Typography>
      )}
    </Stack>
  );
}
