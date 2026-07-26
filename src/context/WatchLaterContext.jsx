import { createContext, useEffect, useState } from "react";

export const WatchLaterContext = createContext();

function WatchLaterProvider({ children }) {
    const [watchLater, setWatchLater] = useState(() => {
        const data = localStorage.getItem("nxtflix_watch_later");

        if (!data) return [];

        try {
            return JSON.parse(data);
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(
            "nxtflix_watch_later",
            JSON.stringify(watchLater)
        );
    }, [watchLater]);

    const isInWatchLater = id =>
        watchLater.some(movie => movie.id === id);

    const toggleWatchLater = movie => {
        if (isInWatchLater(movie.id)) {
            setWatchLater(prev =>
                prev.filter(each => each.id !== movie.id)
            );
        } else {
            setWatchLater(prev => [...prev, movie]);
        }
    };

    return (
        <WatchLaterContext.Provider
            value={{
                watchLater,
                isInWatchLater,
                toggleWatchLater,
            }}
        >
            {children}
        </WatchLaterContext.Provider>
    );
}

export default WatchLaterProvider;