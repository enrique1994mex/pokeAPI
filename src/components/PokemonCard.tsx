import type { Pokemon } from "../types/pokemon"

interface Props {
  pokemon: Pokemon
}

export function PokemonCard({ pokemon }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:shadow-lg transition">

      <img
        src={pokemon.imageUrl}
        alt={pokemon.name}
        className="w-24 h-24 object-contain"
        loading="lazy"
      />

      <h3 className="mt-2 text-lg font-semibold capitalize">
        {pokemon.name}
      </h3>

      <span className="text-sm text-gray-500">
        #{pokemon.id.toString().padStart(3, "0")}
      </span>

    </div>
  )
}