

const FilteredBreed = ({ breed, setBreed }) => {
  return (
    <div className="flex items-center gap-2 p-4 flex-col sm:flex-row ">
      <h1>Filtered Breed</h1>
      <select
        value={breed}
        onChange={(e) =>
          setBreed(e.target.value)}
        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"

      >

        <option value={"All"}>Select All</option>
        <option value={"Labrador Retriever"}>Labrador Retriever</option>
        <option value={"Budgerigar"}>Budgerigar</option>
        <option value={"Shiba Inu"}>Shiba Inu</option>
        <option value={"British Shorthair"}>British Shorthair</option>
        <option value={"French Bulldog"}>French Bulldog</option>
        <option value={"Maine Coon"}>Maine Coon</option>
        <option value={"Beagle"}>Beagle</option>
        <option value={"Border Collie"}>Border Collie</option>
        <option value={"Persian"}>Persian</option>
        <option value={"Mini Rex"}>Mini Rex</option>
        <option value={"Cockatiel"}>Cockatiel</option>
        <option value={"Ragdoll"}>Ragdoll</option>
        <option value={"Siamese"}>Siamese</option>
        <option value={"German Shepherd"}>German Shepherd</option>
        <option value={"Poodle"}>Poodle</option>
        <option value={"Cocker Spaniel"}>Cocker Spaniel</option>
        <option value={"Holland Lop"}>Holland Lop</option>
        <option value={"Siberian Husky"}>Siberian Husky</option>
        <option value={"Bengal"}>Bengal</option>
        <option value={"Golden Retriever"}>Golden Retriever</option>

      </select>
    </div>

  )
}
export default FilteredBreed