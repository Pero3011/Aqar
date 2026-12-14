import { createContext, useContext, useState } from "react";

const STORAGE_KEY = "aqar_favourites";
const DEFAULT_FAVOURITES = [1, 2, 3, 4, 6, 101];

function readStoredFavourites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_FAVOURITES;
  } catch {
    return DEFAULT_FAVOURITES;
  }
}

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState(readStoredFavourites);

  const toggleFavourite = (id) => {
    setFavourites((prev) => {
      const exists = prev.some((item) => String(item) === String(id));
      const next = exists
        ? prev.filter((item) => String(item) !== String(id))
        : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const isFavourite = (id) =>
    favourites.some((item) => String(item) === String(id));

  return (
    <FavouritesContext.Provider
      value={{ favourites, toggleFavourite, isFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return ctx;
}
