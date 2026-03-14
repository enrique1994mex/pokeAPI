
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { setSearch } from "../redux/pokemonSlice"

export function SearchBar() {
  const dispatch = useAppDispatch()

  const search = useAppSelector((state) => state.pokemon.search)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value))
  }

  return (
    <div className="w-full flex justify-center mb-6">
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        value={search}
        onChange={handleChange}
        className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  )
}