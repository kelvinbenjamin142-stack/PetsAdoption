// 'use client'

// import { createContext, useState, useContext, useEffect } from "react"

// export const PetAdoptionContext = createContext()

// export const PetAdoptionProvider = ({ children }) => {

//     const [applications, setApplications] = useState(() => {
//         if (typeof window !== 'undefined') {
//             const adoptedPets = localStorage.getItem("adopt")
//             return adoptedPets ? JSON.parse(adoptedPets) : []
//         }
//         return []
//     })


//     useEffect(() => {
//         localStorage.setItem("adopt", JSON.stringify(applications))
//     }, [applications])

  
//     const submitApplication = (petId, petName, applicantName, applicantEmail) => {
//         const newApplication = {
//             id: Date.now(),
//             petId,
//             petName: petName || "Unknown Pet",
//             applicantName,
//             applicantEmail,
//             status: 'Pending',
//             date: new Date().toLocaleDateString()
//         };
//         setApplications((prevApps) => [...prevApps, newApplication]);
//     };


//     const cancelApplication = (id) => {
//         setApplications((prevApps) => prevApps.filter(app => app.id !== id))
//     }

//     return (

//         <PetAdoptionContext.Provider value={{ 
//             applications, 
//             submitApplication, 
//             cancelApplication 
//         }}>
//             {children}
//         </PetAdoptionContext.Provider>
//     )
// }


// export const usePetAdopt = () => {
//     const context = useContext(PetAdoptionContext)

//     if (!context) {
//         throw new Error("usePetAdopt must be used within a PetAdoptionProvider")
//     }

//     return context
// }



// 'use client'
// import { createContext, useState, useContext, useEffect } from "react"

// export const PetAdoptionContext = createContext()

// export const PetAdoptionProvider = ({ children }) => {
//   // 1. Initialize state with an empty array to match server rendering
//   const [applications, setApplications] = useState([])
//   const [isLoaded, setIsLoaded] = useState(false)

//   // 2. Load data from localStorage only once after mounting
//   useEffect(() => {
//     const adoptedPets = localStorage.getItem("adopt")
//     if (adoptedPets) {
//       setApplications(JSON.parse(adoptedPets))
//     }
//     setIsLoaded(true)
//   }, [])

//   // 3. Save to localStorage only after data has been loaded
//   useEffect(() => {
//     if (isLoaded) {
//       localStorage.setItem("adopt", JSON.stringify(applications))
//     }
//   }, [applications, isLoaded])

//   const submitApplication = (petId, petName, applicantName, applicantEmail) => {
//     const newApplication = {
//       id: Date.now(),
//       petId,
//       petName: petName || "Unknown Pet",
//       applicantName,
//       applicantEmail,
//       status: 'Pending',
//       date: new Date().toLocaleDateString()
//     };
//     setApplications((prevApps) => [...prevApps, newApplication]);
//   };

//   const cancelApplication = (id) => {
//     setApplications((prevApps) => prevApps.filter(app => app.id !== id))
//   }

//   return (
//     <PetAdoptionContext.Provider value={{ applications, submitApplication, cancelApplication }}>
//       {children}
//     </PetAdoptionContext.Provider>
//   )
// }

// export const usePetAdopt = () => {
//   const context = useContext(PetAdoptionContext)
//   if (!context) {
//     throw new Error("usePetAdopt must be used within a PetAdoptionProvider")
//   }
//   return context
// }


'use client'
import { createContext, useState, useContext, useEffect, useSyncExternalStore } from "react"

const subscribeToHydration = () => () => {}
const getClientHydrationSnapshot = () => true
const getServerHydrationSnapshot = () => false

export const PetAdoptionContext = createContext()

export const PetAdoptionProvider = ({ children }) => {
  // 1. Initialize state with a lazy initializer to prevent server-side crashes
  const [applications, setApplications] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("adopt")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  // 2. Track hydration without synchronously updating state within an effect
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot
  )

  // 3. Save to localStorage whenever applications change, skipping server environments
  useEffect(() => {
    if (isHydrated) {
      if (applications.length > 0) {
        localStorage.setItem("adopt", JSON.stringify(applications))
      } else {
        localStorage.removeItem("adopt")
      }
    }
  }, [applications, isHydrated])

  const submitApplication = (petId, petName, applicantName, applicantEmail) => {
    const newApplication = {
      id: Date.now(),
      petId,
      petName: petName || "Unknown Pet",
      applicantName,
      applicantEmail,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };
    setApplications((prevApps) => [...prevApps, newApplication]);
  };

  const cancelApplication = (id) => {
    setApplications((prevApps) => {
      return prevApps.filter(app => app.id !== id);
    })
  }

  // Prevent UI flashes or hydration errors before the client has loaded
  if (!isHydrated) {
    return null // Or return a loading spinner if preferred
  }

  return (
    <PetAdoptionContext.Provider value={{ applications, submitApplication, cancelApplication }}>
      {children}
    </PetAdoptionContext.Provider>
  )
}

export const usePetAdopt = () => {
  const context = useContext(PetAdoptionContext)
  if (!context) {
    throw new Error("usePetAdopt must be used within a PetAdoptionProvider")
  }
  return context
}
