import { createContext, useState } from 'react';

export const FavouriteContext = createContext({
    ids: [],
    addFavourite: (id) => {},
    removeFavourite: (id) => {},
});

export default function FavouriteContextProvider({children}) {
    const [favouriteMealIds, setFavouriteMealIds] = useState([]);
    function addFavourite(id) {
        setFavouriteMealIds((currentFavIds) => [...currentFavIds, id]);
    }
    
    function removeFavourite(id) {
        setFavouriteMealIds((currentFavIds) => currentFavIds.filter((mealId) => mealId !== id));
    }

    return <FavouriteContext.Provider value={{
        ids: favouriteMealIds,
        addFavourite: addFavourite,
        removeFavourite: removeFavourite,
    }}>
        {children}
    </FavouriteContext.Provider>
}