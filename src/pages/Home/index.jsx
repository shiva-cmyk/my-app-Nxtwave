import { useState } from "react";

import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";
import GenreFilter from "../../components/GenreFilter";
import MovieCarousel from "../../components/MovieCarousel";
import movies, { GENRES } from "../../data/movies";

import "./index.css";
function Home() {
    const [selectedGenre, setSelectedGenre] = useState("All");

    const filteredMovies =
        selectedGenre === "All"
            ? movies
            : movies.filter(
                (movie) => movie.genre === selectedGenre
            );

    const trendingMovies = [...movies]
        .sort((a, b) => Number(b.rating) - Number(a.rating))
        .slice(0, 16);

    const freshReleases = movies
        .filter(movie => movie.year >= 2015)
        .slice(0, 16);
    return (
        <>
            <Header />

            <div className="home-container">
                <section className="hero-section">
                    <h1>Discover your next favourite</h1>

                    <p>
                        Browse movies, explore genres and save your favourites to Watch
                        Later.
                    </p>
                </section>
                <MovieCarousel
                    title="Trending Now"
                    movies={trendingMovies}
                    direction="left"
                />

                <MovieCarousel
                    title="Fresh Releases"
                    movies={freshReleases}
                    direction="right"
                />
                <GenreFilter
                    genres={GENRES}
                    selectedGenre={selectedGenre}
                    onChangeGenre={setSelectedGenre}
                />
                <section className="movie-grid">
                    {filteredMovies.length > 0 ? (
                        filteredMovies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                            />
                        ))
                    ) : (
                        <h2>No movies found for this genre.</h2>
                    )}
                </section>
            </div>
        </>
    );
}

export default Home;