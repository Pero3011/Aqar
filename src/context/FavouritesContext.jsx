import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { favouriteService } from "../services/favouriteService";
import { useAuth } from "./AuthContext";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [favourites, setFavourites] = useState([]); // property IDs
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setFavourites([]);
      return;
    }
    try {
      setLoading(true);
      const data = await favouriteService.getFavourites();
      const ids = (data || []).map((f) => f.propertyId ?? f.PropertyId ?? f.id).filter(Boolean);
      setFavourites(ids);
    } catch {
      // Keep current state on failure; UI can still work for toggles attempted later.
      setFavourites((prev) => prev);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (authLoading) return;
    refresh();
  }, [authLoading, refresh]);

  const isFavourite = (id) => favourites.some((item) => String(item) === String(id));

  const toggleFavourite = async (id) => {
    if (!isAuthenticated) {
      return { ok: false, reason: "auth" };
    }
    const exists = isFavourite(id);
    // optimistic update
    setFavourites((prev) =>
      exists ? prev.filter((item) => String(item) !== String(id)) : [...prev, id],
    );
    try {
      if (exists) await favouriteService.removeFavourite(id);
      else await favouriteService.addFavourite(id);
      return { ok: true, saved: !exists };
    } catch (err) {
      // rollback
      setFavourites((prev) =>
        exists ? [...prev, id] : prev.filter((item) => String(item) !== String(id)),
      );
      return { ok: false, reason: "error", error: err };
    }
  };

  return (
    <FavouritesContext.Provider
      value={{ favourites, toggleFavourite, isFavourite, loading, refresh }}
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
