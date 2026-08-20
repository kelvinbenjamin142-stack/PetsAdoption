'use client'

import Image from "next/image"
import Link from "next/link"
import Button from "./Button"
import { usePetFav } from "@/context/PetFavContext"
import { Heart } from "lucide-react"
import { usePetAdopt } from "@/context/PetAdoptionContext"

const PetCard = ({ pet }) => {
  const { favs, togglePetFav } = usePetFav()
  // FIX 1: Destructure 'applications' instead of 'adopt' from the adoption context
  const { applications } = usePetAdopt()
  
  const isFavorite = favs.includes(pet.id)
  
  // FIX 2: Check if this specific pet has already been applied for
  const isApplied = applications.some(app => app.petId === pet.id)

  const handleToggleFav = () => {
    togglePetFav(pet.id)
  }

  const { image } = pet

  return (
    <div>
      <div className="bg-[#b8ccbd] rounded-lg p-4 m-4 shadow-md flex flex-col justify-between max-w-75 ">
        <Link href={`/pets/${pet.id}`}>
          <Image
            src={image}
            alt={pet.name}
            width={200}
            height={300}
            className="mx-auto flex-1 object-cover h-48 rounded-md"
          />
        </Link>

        <div className="mt-4 px-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-[16px]">{pet.name}</h3>
            <button
              type="button"
              onClick={handleToggleFav}
              className="cursor-pointer p-2 rounded-full transition-colors duration-200 bg-[#f7f7f7] hover:bg-[#ef4444]/10"
            >
              <Heart 
                className={`transition-transform duration-200 ${isFavorite ? "scale-110" : "scale-100"} hover:scale-105`}
                fill={isFavorite ? "#ef4444" : "none"}
                color={isFavorite ? "#ef4444" : "currentColor"}
              />
            </button>
          </div>
          <p className="text-slate-600 text-sm mt-2">Type: {pet.type}</p>
          <p className="text-slate-600 text-sm">Age: {pet.age}</p>
          <p className="text-slate-600 text-sm line-clamp-2">{pet.description}</p>
        </div>

        {/* FIX 3: Turned the action button into a Link or handled states dynamically */}

        {/* TODO: Code to take to the adopt page where users can adopt a pet */}
        <Link href={`/adopt`} className="w-full block">
          <Button
            label={isApplied ? "Application Pending" : "Adopt Pet"}
            className={`w-full my-6 rounded-full transition-colors ${
              isApplied 
                ? "bg-amber-700 text-white cursor-not-allowed" 
                : "bg-slate-800 text-white hover:bg-slate-700"
            }`}
            disabled={isApplied}
          />
        </Link>
      </div>
    </div>
  )
}

export default PetCard
