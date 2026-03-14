import type { PokemonApiResponse, Pokemon } from "../types/pokemon";
import { mapToPokemon } from "./pokemonMapper";

const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemons = async (limit: number, offset: number): Promise<{ count: number; results: Pokemon[] }> => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

  const data: PokemonApiResponse = await response.json();
  
  return {
    count: data.count,
    results: data.results.map(mapToPokemon)
  }
}