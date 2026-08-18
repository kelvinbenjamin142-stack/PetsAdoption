import Image from "next/image";
import Link from "next/link";
import Button from "./Button";


const PetCard = ({ pet }) => {
  const { image: image } = pet;
  return (
    <div>
      <div className="bg-slate-200 rounded-lg p-4 m-4 shadow-md flex flex-col justify-between max-w-75">
        <Link href={`/pets/${pet.id}`}>
          <Image
            src={image}
            alt={pet.name}
            width={200}
            height={300}
            className="mx-auto flex-1"
          />
        </Link>

        <div className="mt-4 px-6">
          <h3 className="font-bold text-[16px]">{pet.name}</h3>
          <p className="text-slate-600 text-sm">Type: {pet.type}</p>
          <p className="text-slate-600 text-sm">Age: {pet.age}</p>
          <p className="text-slate-600 text-sm">{pet.description}</p>
        </div>

        <Button 
        label="Add to Adopt"
        className="bg-slate-800 text-white my-6 rounded-full"
        />

      </div>
    </div>
  )
}
export default PetCard