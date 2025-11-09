import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocalMoviesIcon from '@mui/icons-material/LocalMovies';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const recommendedMovies = [
    { title: "The Shawshank Redemption", year: "1994", genre: "Drama" },
    { title: "Inception", year: "2010", genre: "Sci-Fi" },
    { title: "The Dark Knight", year: "2008", genre: "Action" },
    { title: "Pulp Fiction", year: "1994", genre: "Crime" },
    { title: "Fight Club", year: "1999", genre: "Drama" },
    { title: "The Matrix", year: "1999", genre: "Sci-Fi" },
    { title: "Forrest Gump", year: "1994", genre: "Drama" },
    { title: "Goodfellas", year: "1990", genre: "Crime" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleRecommendedClick = (title) => {
    setQuery(title);
    onSearch(title);
    setIsSearchFocused(false);
  };

  return (
    <Box sx={{ position: 'relative', width: '100%', mb: 4 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ 
        display: 'flex', 
        gap: 2,
        mb: isSearchFocused ? 1 : 4 
      }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
              },
              '&.Mui-focused': {
                backgroundColor: 'rgba(255, 255, 255, 1)',
              }
            }
          }}
        />
        <Button 
          type="submit" 
          variant="contained" 
          color="primary"
          sx={{
            minWidth: '120px',
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
          }}
        >
          Search
        </Button>
      </Box>

      {isSearchFocused && (
        <Paper
          elevation={8}
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1000,
            mt: 1,
            backgroundColor: 'rgba(18, 18, 18, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              px: 2,
              py: 1,
              color: 'rgba(255, 255, 255, 0.7)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            Recommended Movies
          </Typography>
          <List sx={{ maxHeight: '300px', overflow: 'auto' }}>
            {recommendedMovies.map((movie, index) => (
              <ListItem
                key={index}
                button
                onClick={() => handleRecommendedClick(movie.title)}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ 
                    bgcolor: 'primary.main',
                    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', 
                  }}>
                    <LocalMoviesIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={<Typography color="white">{movie.title}</Typography>}
                  secondary={
                    <Typography color="rgba(255, 255, 255, 0.7)" variant="body2">
                      {movie.year} • {movie.genre}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
};

export default SearchBar;