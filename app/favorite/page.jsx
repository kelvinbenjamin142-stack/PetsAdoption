'use client'
import { useState, useEffect } from "react"
import FavCard from "@/components/FavCard"
import { usePetFav } from "@/context/PetFavContext"


const FavouritesPage = () => {
  const { favs, togglePetFav } = usePetFav() 
  const [pets, setPets] = useState([]) 
  const [loading, setLoading] = useState(true) 

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await fetch(`/api/pets`)
        if (!response.ok) {
          throw new Error("Failed to fetch pets")
        }
        const data = await response.json()
        setPets(data)
      } catch (error) {
        console.error("Error fetching pets:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchPets()
  }, [])

  // Filter the pets array, not the fetchPets function
  const favouritePets = pets.filter(pet => favs.includes(pet.id))

  if (loading) return <div className="text-white text-center py-10">Loading...</div>

  return (
    <div className="max-w-7xl mx-auto py-10">
      <h1 className="text-4xl font-semibold text-amber-950">What you liked</h1>
      <p className="mt-3 text-amber-950">
        Here you can find all the pets you liked and adopt them.
      </p>
      {favouritePets.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-[#839a88] p-8 text-amber-950">
          No favorites yet. Tap the heart on a pet to add it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {favouritePets.map((pet) => (
            <FavCard key={pet.id} pet={pet} onFavToggle={togglePetFav} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FavouritesPage
