import { Link } from "react-router-dom";
import "./index.css";

function MovieCarousel({ title, movies, direction = "left" }) {
    return (
        <section className="carousel-section">
            <h2>{title}</h2>

            <div className={`carousel-track ${direction}`}>
                {[...movies, ...movies].map((movie, index) => (
                    <Link
                        key={`${movie.id}-${index}`}
                        to={`/movies/${movie.id}`}
                        className="carousel-link"
                    >
                        <div className="carousel-card">
                            <img src={movie.poster} alt={movie.title} />

                            <div className="carousel-overlay">
                                <h4>{movie.title}</h4>
                                <p>
                                    {movie.genre} • ⭐ {movie.rating}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default MovieCarousel;