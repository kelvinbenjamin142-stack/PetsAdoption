"use client"

import PetCard from '@/components/PetCard';
import SearchPet from '@/components/SearchPet';
import FilteredBreed from '@/components/FilteredBreed';
import { useEffect, useMemo, useState } from "react"
import { useFilter } from '@/context/FilterContext';


const PetsPage = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { searchPet, setSearchPet, breed, setBreed } = useFilter()


  const filtered = useMemo(() => {
    return pets.filter((pet) => {
      const matchSearchPet = pet.type
        .toLowerCase()
        .includes(searchPet.toLowerCase())

      const matchBreed = breed == 'All' || pet.breed == breed || pet.type

      return matchSearchPet && matchBreed

    });
  }, [pets, searchPet, breed]);


  useEffect(() => {
    const fetchPets = async () => {
      try {
        // fetching from an api
        const response = await fetch(`/api/pets`)

        if (!response.ok) {
          throw new Error("Failed to fetch pets")
        }

        const data = await response.json();
        setPets(data);

      } catch (error) {
        console.error("Error fetching pets:", error)

      } finally {
        setLoading(false)
      }
    }
    fetchPets()
  }, [])



  return (
    <div>
      {loading && (<p>Loading pets</p>)}

      <div className='grid grid-cols-2 p-4'>
        <SearchPet searchPet={searchPet} setSearchPet={setSearchPet} />
        <FilteredBreed breed={breed} setBreed={setBreed} />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4'>
        {!loading && filtered.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>


    </div>
  )
}
export default PetsPage