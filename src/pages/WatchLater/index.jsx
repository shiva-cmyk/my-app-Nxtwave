import { useContext } from "react";

import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";
import { WatchLaterContext } from "../../context/WatchLaterContext";

import "./index.css";

function WatchLater() {
    const { watchLater } = useContext(WatchLaterContext);

    return (
        <>
            <Header />

            <div className="watchlater-container">
                <h1>Watch Later</h1>

                {watchLater.length === 0 ? (
                    <div className="empty-view">
                        <h2>No movies added yet</h2>
                        <p>Add movies from Home or Movie Details.</p>
                    </div>
                ) : (
                    <div className="movie-grid">
                        {watchLater.map(movie => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default WatchLater;