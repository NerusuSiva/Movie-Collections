import React from 'react';
import { Typography } from '@mui/material';
import MovieGrid from './MovieGrid';

const FavoritesList = ({ favorites, onToggleFavorite }) => {
  return (
    <div>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Favorite Movies
      </Typography>
      {favorites.length > 0 ? (
        <MovieGrid
          movies={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <Typography variant="body1" color="text.secondary">
          No favorite movies yet. Start adding some!
        </Typography>
      )}
    </div>
  );
};

export default FavoritesList;