'use client'

import { usePetFav } from "@/context/PetFavContext"
import { Heart, PawPrint } from "lucide-react"
import Link from "next/link"

const Navbar = () => {
  const { favs } = usePetFav()
  const favLength = favs.length

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Pets", href: "/pets" },
    { label: "Favorite", href: "/favorite" }, 
    { label: "Adopt", href: "/adopt" },
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
  ]

  return (
    <header className="bg-[#617a66] ">
      <main className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4">
        {/* Logo */}
        <h4 className="font-bold text-xl flex gap-1 text-amber-950">
          <PawPrint />
          <span>PawPal</span>
        </h4>

        {/* Navigation Links */}
        <div className="flex gap-4 text-white items-center">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="flex items-center gap-1 transition-colors">
              {link.label}
              {/* Option A: Add count directly next to the "Favorite" text link */}
              {link.label === "Favorite" && favLength > 0 && (
                <span className="bg-[#ef4444] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {favLength}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Action Elements (Heart & Donate Button) */}
        <div className="flex items-center gap-6">
          <Link className="text-white bg-amber-950 py-3 px-8 rounded-2xl inline-block hover:bg-amber-900 transition-colors" href="/donate">
            Donate
          </Link>
        </div>
      </main>
    </header>
  )
}

export default Navbar




// 'use client'

// import { usePetFav } from "@/context/PetFavContext"
// import { Heart, PawPrint } from "lucide-react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// // 1. Import useState and useEffect hooks
// import { useState, useEffect } from "react"

// const Navbar = () => {
//   const { favs } = usePetFav()
//   const favLength = favs.length
  
//   const pathname = usePathname()
//   const isPetsPage = pathname === "/pets"

//   // 2. State to handle navbar visibility and scroll positions
//   const [isVisible, setIsVisible] = useState(true)
//   const [lastScrollY, setLastScrollY] = useState(0)

//   // 3. Track scroll movement
//   useEffect(() => {
//     const controlNavbar = () => {
//       if (typeof window !== 'undefined') {
//         // If scrolling down, hide navbar. If scrolling up, show navbar.
//         if (window.scrollY > lastScrollY && window.scrollY > 80) {
//           setIsVisible(false) // Scrolling down
//         } else {
//           setIsVisible(true) // Scrolling up
//         }
//         // Save current scroll position for next comparison
//         setLastScrollY(window.scrollY)
//       }
//     }

//     window.addEventListener('scroll', controlNavbar)

//     // Clean up event listener when component unmounts
//     return () => {
//       window.removeEventListener('scroll', controlNavbar)
//     }
//   }, [lastScrollY])

//   const navLinks = [
//     { label: "Home", href: "/" },
//     { label: "Pets", href: "/pets" },
//     { label: "Favorite", href: "/favorite" }, 
//     { label: "Adopt", href: "/adopt" },
//     { label: "About Us", href: "/about-us" },
//     { label: "Contact Us", href: "/contact-us" },
//   ]

//   // 4. Build dynamic classes for structural visibility
//   const visibilityClass = isVisible ? "translate-y-0" : "-translate-y-full"

//   return (
//     // 5. Added transition-transform and duration classes to animate slide movements smoothly
//     <header 
//       className={`bg-[#617a66] transition-transform duration-300 ease-in-out ${
//         isPetsPage ? `fixed top-0 left-0 right-0 z-50 ${visibilityClass}` : "relative"
//       }`}
//     >
//       <main className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4">
//         {/* Logo */}
//         <h4 className="font-bold text-xl flex gap-1 text-amber-950">
//           <PawPrint />
//           <span>PawPal</span>
//         </h4>

//         {/* Navigation Links */}
//         <div className="flex gap-4 text-white items-center">
//           {navLinks.map((link) => (
//             <Link key={link.label} href={link.href} className="flex items-center gap-1 transition-colors">
//               {link.label}
//               {/* Option A: Add count directly next to the "Favorite" text link */}
//               {link.label === "Favorite" && favLength > 0 && (
//                 <span className="bg-[#ef4444] text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                   {favLength}
//                 </span>
//               )}
//             </Link>
//           ))}
//         </div>

//         {/* Action Elements (Heart & Donate Button) */}
//         <div className="flex items-center gap-6">
//           <Link className="text-white bg-amber-950 py-3 px-8 rounded-2xl inline-block hover:bg-amber-900 transition-colors" href="/donate">
//             Donate
//           </Link>
//         </div>
//       </main>
//     </header>
//   )
// }

// export default Navbar
