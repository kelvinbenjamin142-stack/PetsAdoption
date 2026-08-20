'use client'

import Button from "@/components/Button"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"


const PetDetailPage = () => {

  const { id } = useParams()

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('')

  useEffect(() => {

    if (!id) return;

    const fetchPets = async () => {
      try {

        const response = await fetch(`/api/pets/${id}`)

        const data = await response.json();
        setPet(data);
        console.log(`Fetched Pet:`, data);

      } catch (error) {
        console.error('Error fetching pets', error);
        setError('Unable to load this book right now.');
      } finally {
        setLoading(false);
      }
    }

    fetchPets()

  }, [id])

  return (
    <div className="p-6">
      {loading && <p>Loading Pets...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && !pet && (
        <p className="text-slate-600">No pet found for this item</p>
      )}

      {!loading && pet && (
        <div className="mt-4 rounded-lg bg-[#b8ccbd] p-6 shadow-md flex gap-4">
          <div>
            <Image src={pet.image} alt={pet.name} width={400} height={400} />
          </div>

          <div>
            <h3 className="font-bold text-2xl">{pet.name}</h3>
            <p className="text-slate-600 text-lg">{pet.description}</p>
            <p className="text-slate-600 font-medium">Type:{pet.type}</p>
            <div className="mt-4 flex text-slate-900 font-semibold justify-center gap-2">
              <p className="text-slate-600 text-sm">Breed:{pet.breed}</p>
              <p className="text-slate-600 text-sm">Age:{pet.age}</p>
            </div>
          </div>

          <div className={'mt-4'}>
           <Link href={`/adopt`}>
            <Button 
            label="Add to Adopt"
            className={`text-white ${pet.gender ? 'bg-amber-950' : 'bg-gray-600 hover:bg-gray-700'}`}
            />
           </Link>
          </div>
        </div>
      )}
    </div>
  )
}
export default PetDetailPage