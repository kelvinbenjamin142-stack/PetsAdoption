'use client'

import { createContext, useState, useContext, useEffect } from "react"

export const FilterContext = createContext()

export const FilterProvider = ({ children }) => {
      const [searchPet, setSearchPet] = useState('');
      const [breed, setBreed] = useState('All');

      return (
        <FilterContext.Provider value={{
            searchPet,
            setSearchPet,
            breed,
            setBreed
        }}>
            { children }
        </FilterContext.Provider>
      )
}

const useFilter = () => {
    const context = useContext(FilterContext)

    if(!context){
        throw new Error("useFilter must be used within a FilterProvider")
    }

    return context
}

export { useFilter }