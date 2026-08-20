
// "use client"

// import Image from "next/image";
// import { Star } from "lucide-react";
// import Button from "./Button";

// const FavCard = ({ pet, onFavToggle }) => {
    
// const { id,image, name, description, } = pet;
//     return (
//         <div className="bg-[#f7f7f7] rounded-2xl p-5 flex flex-col gap-4 shadow-sm border border-[#dcebe9]">
//             <Image
//                 src={image}
//                 alt={name}
//                 width={320}
//                 height={240}
//                 className="w-full h-48 object-cover rounded-xl bg-[#dcebe9]"
//             />

//             <div className="flex flex-col gap-2">
//                 <h2 className="text-xl font-semibold text-[#1f2524]">{name}</h2>
//                 <p className="text-sm text-[#1f2524]/70 line-clamp-3">{description}</p>
//             </div>

//             <div className="flex items-center justify-between gap-3">
//                 {/* <span className="text-lg font-semibold text-[#1d4840]">${price.toFixed(2)}</span> */}
//                 {/* <span className="inline-flex items-center gap-1 text-sm text-[#1f2524]/80">
//                     <Star size={16} />
//                     {rating} ({reviews})
//                 </span> */}
//             </div>

//             <Button
//                 label="Remove from favourites"
//                 className="bg-[#dcebe9] hover:bg-[#c7e6e5] text-[#1f2524] w-full"
//                 onClick={() => onFavToggle(id)}
//             />
//         </div>
//     )
// }

// export default FavCard



"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import Button from "./Button";


const FavCard = ({ pet, onFavToggle }) => {
  // 1. FIXED: Added 'id' to the destructuring assignment
  const { id, image, name, description } = pet; 

  return (
    <div className="bg-[#f7f7f7] rounded-2xl p-5 flex flex-col gap-4 shadow-sm border border-[#dcebe9]">
      <Image 
        src={image} 
        alt={name} 
        width={320} 
        height={240} 
        className="w-full h-48 object-cover rounded-xl bg-[#dcebe9]" 
      />
      
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-[#1f2524]">{name}</h2>
        <p className="text-sm text-[#1f2524]/70 line-clamp-3">{description}</p>
      </div>
      
      <div className="flex items-center justify-between gap-3">
        {/* <span className="text-lg font-semibold text-[#1d4840]">${price.toFixed(2)}</span> */}
        {/* <span className="inline-flex items-center gap-1 text-sm text-[#1f2524]/80">
          <Star size={16} /> {rating} ({reviews})
        </span> */}
      </div>
      
      {/* 2. FIXED: 'id' is now defined and will pass correctly to onFavToggle */}
      <Button 
        label="Remove from favourites" 
        className="bg-[#dcebe9] hover:bg-[#c7e6e5] text-[#1f2524] w-full" 
        onClick={() => onFavToggle(id)} 
      />
    </div>
  );
};

export default FavCard;
