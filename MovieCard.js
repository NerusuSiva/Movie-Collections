import React from 'react';
import { Card, CardContent, CardMedia, Typography, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const MovieCard = ({ movie, isFavorite, onToggleFavorite }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="300"
        image={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
        alt={movie.Title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" sx={{ color: 'white' }}>
          {movie.Title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {movie.Year}
        </Typography>
        {movie.Genre && (
          <Typography variant="body2" sx={{ color: 'white' }}>
            <strong>Genre:</strong> {movie.Genre}
          </Typography>
        )}
        {movie.Director && (
          <Typography variant="body2" sx={{ color: 'white' }}>
            <strong>Director:</strong> {movie.Director}
          </Typography>
        )}
        {movie.Plot && (
          <Typography variant="body2" sx={{ color: 'white' }}>
            <strong>Plot:</strong> {movie.Plot}
          </Typography>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
          <IconButton
            onClick={() => onToggleFavorite(movie)}
            color={isFavorite ? 'error' : 'default'}
          >
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MovieCard;