import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import { getPokemons } from "../services/pokemonApi";

export function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const data = await getPokemons(20, 0);
      setPokemons(data);
    };

    fetchPokemons();
  }, []);

  console.log(pokemons);

  return (
    <div>
      <h2>Lista de Pokémon</h2>
      {/* Aquí se mostrarán los Pokémon */}
    </div>
  );
}