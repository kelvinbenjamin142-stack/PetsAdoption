 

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