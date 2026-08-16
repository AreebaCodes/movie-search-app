// import { SearchBar } from './components/SearchBar'; 
// import { MovieCard } from './components/MovieCard'; 
// import { AuthForm } from './components/AuthForm';
//  import { useMovieSearch } from './viewmodels/useMovieSearch'; 
//  import { useAuth } from './viewmodels/useAuth';
//   import { useFavorites } from './viewmodels/useFavorites';
  
//    import './App.css';
//     function App() { const { query, setQuery, movies, loading, error } = useMovieSearch(); const { user, authLoading, authError, signUp, logIn, logOut } = useAuth(); const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites(user?.uid); if (authLoading) { return <div className="page-center">Loading...</div>; } if (!user) { return <AuthForm onSignUp={signUp} onLogIn={logIn} error={authError} />; } function handleToggleFavorite(movie: import('./models/Movie').Movie) { if (isFavorite(movie.imdbID)) { removeFavorite(movie.imdbID); } else { addFavorite(movie); } } return ( <div className="app"> <header className="app-header"> <h1>Movie Search</h1> <div className="header-right"> <span className="user-email">{user.email}</span> <button className="btn-ghost" onClick={logOut}>Log Out</button> </div> </header> <SearchBar query={query} onQueryChange={setQuery} /> {loading && <p className="status-text">Loading...</p>} {error && <p className="status-text status-error">{error}</p>} <section> <h2>Results</h2> <div className="movie-grid"> {movies.map((movie) => ( <MovieCard key={movie.imdbID} movie={movie} isFavorite={isFavorite(movie.imdbID)} onToggleFavorite={handleToggleFavorite} /> ))} </div> </section> <section> <h2>My Favorites</h2> <div className="movie-grid"> {Object.values(favorites).length === 0 && ( <p className="status-text">No favorites yet — click "Favorite" on a movie to save it here.</p> )} {Object.values(favorites).map((movie) => ( <MovieCard key={movie.imdbID} movie={movie} isFavorite={true} onToggleFavorite={handleToggleFavorite} /> ))} </div> </section> </div> ); } export default App;

 import { PlaygroundDemo } from './playground/PlaygroundDemo'; 
function App() { return <PlaygroundDemo />; }
export default App;
