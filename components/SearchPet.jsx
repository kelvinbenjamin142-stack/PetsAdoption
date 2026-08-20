 

 const SearchPet = ({searchPet, setSearchPet}) => {
   return (
     <div className="flex items-center gap-2 p-4 flex-col sm:flex-row">

        <label htmlFor="search" className="text-gray-700 font-semibold">
          Search:
        </label>
        <input
        placeholder="Search for pets..."
        value={searchPet}
        onChange={(e) => setSearchPet(e.target.value)}
        className="border border-gray-300 rounded-md py-4 px-4 focus:outlike-none focus:ring-2 focus:ring-blue-500"
        />
     </div>
   )
 }
 export default SearchPet





// 'use client'

// import { usePathname } from "next/navigation"
// // 1. Import useState and useEffect hooks
// import { useState, useEffect } from "react"

// const SearchPet = ({ searchPet, setSearchPet }) => {
//   const pathname = usePathname()
//   const isPetsPage = pathname === "/pets"

//   // 2. State to handle visibility and scroll positions
//   const [isVisible, setIsVisible] = useState(true)
//   const [lastScrollY, setLastScrollY] = useState(0)

//   // 3. Track scroll movement to match navbar behavior
//   useEffect(() => {
//     const controlSearch = () => {
//       if (typeof window !== 'undefined') {
//         if (window.scrollY > lastScrollY && window.scrollY > 80) {
//           setIsVisible(false) // Scrolling down
//         } else {
//           setIsVisible(true) // Scrolling up
//         }
//         setLastScrollY(window.scrollY)
//       }
//     }

//     window.addEventListener('scroll', controlSearch)

//     return () => {
//       window.removeEventListener('scroll', controlSearch)
//     }
//   }, [lastScrollY])

//   // 4. Build dynamic class for visibility transition
//   // We use -translate-y-[150px] to slide it far enough up to hide behind the viewport
//   const visibilityClass = isVisible ? "translate-y-0" : "-translate-y-[150px]"

//   return (
//     // 5. Added transition-transform, duration, and visibilityClass
//     <div 
//       className={`flex items-center gap-2 p-4 flex-col sm:flex-row bg-white w-full transition-transform duration-300 ease-in-out ${
//         isPetsPage ? `fixed top-[72px] left-0 right-0 z-40 border-b border-gray-100 ${visibilityClass}` : "relative"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto w-full flex items-center gap-2 justify-center sm:justify-start px-4">
//         <label htmlFor="search" className="text-gray-700 font-semibold">
//           Search:
//         </label>
//         <input
//           id="search"
//           placeholder="Search for pets..."
//           value={searchPet}
//           onChange={(e) => setSearchPet(e.target.value)}
//           className="border border-gray-300 rounded-md py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 "
//         />
//       </div>
//     </div>
//   )
// }

// export default SearchPet
