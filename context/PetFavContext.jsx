'use client'

import { createContext, useState, useContext, useEffect } from "react"

export const PetFavContext = createContext()

export const PetFavProvider = ({ children }) => {
    const [favs, setFavs] = useState(() => {
        if (typeof window !== 'undefined') {
            const storedFavs = localStorage.getItem("favs")
            return storedFavs ? JSON.parse(storedFavs) : []
        }
        return []
    })


    useEffect(() => {
        localStorage.setItem("favs", JSON.stringify(favs))
    }, [favs])

    const togglePetFav = (petId) => {
        setFavs((prevPetFavs) => {
            if (prevPetFavs.includes(petId)) {
                return prevPetFavs.filter(id => id !== petId)
            } else {
                return [...prevPetFavs, petId]
            }
        })
    }
    return (
        <PetFavContext.Provider value={{
            favs,
            setFavs,
            togglePetFav
        }}>
            {children}
        </PetFavContext.Provider>
    )
}

const usePetFav = () => {
    const context = useContext(PetFavContext)

    if (!context) {
        throw new Error("usePetFav must be used within a PetFavProvider")
    }

    return context
}

export { usePetFav }