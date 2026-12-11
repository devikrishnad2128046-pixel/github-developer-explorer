import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(
      localStorage.getItem("devfinder-favorites") || "[]"
    );
  });

  useEffect(() => {
    localStorage.setItem(
      "devfinder-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (user) => {
    setFavorites((old) =>
      old.some((item) => item.login === user.login)
        ? old.filter((item) => item.login !== user.login)
        : [...old, user]
    );
  };

  const isFavorite = (username) =>
    favorites.some((item) => item.login === username);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () =>
  useContext(FavoritesContext);