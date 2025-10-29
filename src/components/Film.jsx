import { useState, useEffect } from "react";
import axios from "axios";
import defaultImg from "../assets/default.jpg"


function Film () {
    const [search, setSearch] = useState('');
    const [film, setFilm] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_KEY = import.meta.env.VITE_API_KEY
    const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`
    
    const fetchFilm = async () => {
        if (!search.trim()) return;


        setLoading(true);
        setError("");
        setFilm([])

        try {
            const response = await axios.get(`${BASE_URL}&s=${search}`)
            setFilm(response.data.Search || []);
        } catch (error) {
            setError('Movie not Found!')
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFilm()
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchFilm()
        
    }
    const handleError = (e) => {
        e.target.src = defaultImg
    }

    return(
        <>
         <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-orange-300 to-green-400 text-gray-800 p-6">
      <h1 className="text-3xl font-bold mb-6"> Movie Finder</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a movie..."
          className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-green-700 hover:bg-orange-500 text-white px-4 py-2 rounded-lg transition"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-lg animate-pulse">Loading movies...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {film.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-4 w-60 text-center"
          >
            <img
              src={movie.Poster}
              alt={movie.Title}
              onError={handleError}
              className="rounded-lg mb-3 h-72 w-full object-cover"
            />
            <h2 className="text-lg font-semibold">{movie.Title}</h2>
            <p className="text-gray-600 font-bold capitalize">{movie.Year}</p>
            <p className="text-gray-600 font-bold capitalize">{movie.Type}</p>          
            
            
          </div>
        ))}
      </div>
    </div>
    </>
    )
}
export default Film