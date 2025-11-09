import React, { useState } from 'react';
import { Container, CircularProgress, Alert, Typography, Box, Tabs, Tab } from '@mui/material';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [activeView, setActiveView] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const homePageMovies = [
    {
      Title: "The Shawshank Redemption",
      Year: "1994",
      imdbID: "tt0111161",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg"
    },
    {
      Title: "The Dark Knight",
      Year: "2008",
      imdbID: "tt0468569",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
    },
    {
      Title: "Inception",
      Year: "2010",
      imdbID: "tt1375666",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
    },
    {
      Title: "The Godfather",
      Year: "1972",
      imdbID: "tt0068646",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
    },
    {
      Title: "One Flew Over the Cuckoo's Nest",
      Year: "1975",
      imdbID: "tt0073486",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BZjA0OWVhOTAtYWQxNi00YzNhLWI4ZjYtNjFjZTEyYjJlNDVlL2ltYWdlL2ltYWdlXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg"
    },
    {
      Title: "Goodfellas",
      Year: "1990",
      imdbID: "tt0099685",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BY2NkZjEzMDgtN2RjYy00YzM1LWI4ZmQtMjIwYjFjNmI3ZGEwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
    },
    {
      Title: "Pulp Fiction",
      Year: "1994",
      imdbID: "tt0110912",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
    },
    {
      Title: "Schindler's List",
      Year: "1993",
      imdbID: "tt0108052",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3YzItYTk3M2UwOTU5Njg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
    },
    {
      Title: "12 Angry Men",
      Year: "1957",
      imdbID: "tt0050083",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_SX300.jpg"
    },
    {
      Title: "Forrest Gump",
      Year: "1994",
      imdbID: "tt0109830",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg"
    },
    {
      Title: "The Matrix",
      Year: "1999",
      imdbID: "tt0133093",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
    },
    {
      Title: "Fight Club",
      Year: "1999",
      imdbID: "tt0137523",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
    },
    {
      Title: "The Green Mile",
      Year: "1999",
      imdbID: "tt0120689",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_SX300.jpg"
    },
    {
      Title: "Saving Private Ryan",
      Year: "1998",
      imdbID: "tt0120815",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BZjhkMDM4MWItZTVjOC00ZDRhLThmYTAtM2I5NzBmNmNlMzI1XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_SX300.jpg"
    },
    {
      Title: "Parasite",
      Year: "2019",
      imdbID: "tt6751668",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg"
    },
    {
      Title: "Casablanca",
      Year: "1942",
      imdbID: "tt0034583",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BY2IzZGY2YmEtYzljNS00NTM5LTgwMzUtMzM1NjQ4NGI0OTk0XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_SX300.jpg"
    },
    {
      Title: "Spirited Away",
      Year: "2001",
      imdbID: "tt0245429",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
    },
    {
      Title: "Gladiator",
      Year: "2000",
      imdbID: "tt0172495",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
    },
    {
      Title: "Interstellar",
      Year: "2014",
      imdbID: "tt0816692",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
    },
    {
      Title: "Toy Story",
      Year: "1995",
      imdbID: "tt0114709",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BMDU2ZWJlMjktMTRhMy00ZTA5LWEzNDgtYmNmZTEwZTViZWJkXkEyXkFqcGdeQXVyNDQ2OTk4MzI@._V1_SX300.jpg"
    },
    {
      Title: "The Silence of the Lambs",
      Year: "1991",
      imdbID: "tt0102926",
      Type: "movie",
      Poster: "https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
    }
  ];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const searchMovies = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `http://www.omdbapi.com/?s=${query}&apikey=f79c8c53`
      );
      if (response.data.Response === 'True') {
        // Merge OMDB results with homePageMovies
        const mergedResults = response.data.Search.map((movie) => {
          const homeMovie = homePageMovies.find(hm => hm.imdbID === movie.imdbID);
          return homeMovie ? homeMovie : movie;
        });
        setMovies(mergedResults);
      } else {
        setError('No movies found');
        setMovies([]);
      }
    } catch (err) {
      setError('Error fetching movies');
      setMovies([]);
    }
    setLoading(false);
  };

  const toggleFavorite = (movie) => {
    setFavorites((prevFavorites) => {
      const isFavorite = prevFavorites.some((fav) => fav.imdbID === movie.imdbID);
      if (isFavorite) {
        return prevFavorites.filter((fav) => fav.imdbID !== movie.imdbID);
      }
      return [...prevFavorites, movie];
    });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        mb: 4, 
        gap: 2,
        position: 'relative',
        zIndex: 1
      }}>
        <Box
          component="img"
          src="https://cdn-icons-png.flaticon.com/512/1038/1038100.png"
          alt="Movie Collection Logo"
          sx={{
            width: '60px',
            height: '60px',
            animation: 'pulse 2s infinite'
          }}
        />
        <Typography 
          variant="h4" 
          component="h1" 
          sx={{
            color: 'white',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}
        >
          Movie Collection
        </Typography>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={activeView} 
          onChange={(e, newValue) => setActiveView(newValue)}
          centered
          sx={{
            '& .MuiTab-root': {
              color: 'rgba(255, 255, 255, 0.7)',
              '&.Mui-selected': {
                color: 'white',
              }
            }
          }}
        >
          <Tab label="Home" value="home" />
          <Tab label="Search Movies" value="search" />
          <Tab 
            label={`Favorites (${favorites.length})`} 
            value="favorites" 
          />
        </Tabs>
      </Box>      {activeView === 'home' && (
        <>
          <Typography variant="h5" sx={{ mb: 3, color: 'white', textAlign: 'center' }}>
            Top Rated Movies of All Time
          </Typography>
          <MovieGrid
            movies={homePageMovies}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </>
      )}

      {activeView === 'search' && (
        <>
          <SearchBar onSearch={searchMovies} />
          
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              <CircularProgress />
            </Box>
          )}
          
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          {movies.length > 0 && (
            <MovieGrid
              movies={movies}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </>
      )}

      {activeView === 'favorites' && (
        <>
          <Typography variant="h5" sx={{ mb: 3, color: 'white', textAlign: 'center' }}>
            Your Favorite Movies
          </Typography>
          {favorites.length === 0 ? (
            <Alert severity="info" sx={{ mb: 3 }}>
              No favorite movies yet. Add some from the Home or Search pages!
            </Alert>
          ) : (
            <MovieGrid
              movies={favorites}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </>
      )}
    </Container>
  );
}

export default App;
