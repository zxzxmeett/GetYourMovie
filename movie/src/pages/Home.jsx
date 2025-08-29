import '../css/Home.css'
import { searchMovies,getPopularMovies } from '../services/api';
import MovieCard from "../components/MovieCard"
import{ useState,useEffect } from "react";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.error("Failed to fetch popular movies:", error);
                setError("Failed to load popular movies.");
            }
            finally {
                setLoading(false);
            }
        };
        loadPopularMovies();
    } , []);

    const handleSearch = async(e) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            setError("Please enter a search query.");
            return;
        }
        if (loading) {
            return; // Prevent search while loading
        }
        setLoading(true);
        try
        {
            const searchResultes = await searchMovies(searchQuery);
            setMovies(searchResultes);
            setError(null); // Clear any previous errors
        } catch(err) {
                console.error("Search failed:", err);
                setError("Failed to search for movies.");
        } finally {
            setLoading(false);
        }
        setSearchQuery(""); // Clear the search input after search
    };

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for a movie..." 
            className="search-input" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}/>
            <button type="submit" className="search-button">Search</button>
        </form>

        <p className='Trending'>Today's Trending Movies.....</p>

        {error && <p className="error-message">{error}</p>}
        {loading && <p>Loading movies...</p>}
        <div className="movies-grid">
            {movies.map(
                movie =>
            <MovieCard movie={movie} key={movie.id}/> 
            )} 
        </div>
    </div>  
}

export default Home