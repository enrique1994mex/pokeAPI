import type { PokemonApiResult, Pokemon } from "../types/pokemon"

export const mapToPokemon = (pokemon: PokemonApiResult): Pokemon => {
  const id = Number(pokemon.url.split("/").filter(Boolean).pop())

  return {
    id,
    name: pokemon.name,
    imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
  }
}