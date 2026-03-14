import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchPokemons } from "../redux/pokemonSlice";
import { PokemonCard } from "./PokemonCard";

export function PokemonList() {
  const dispatch = useAppDispatch();
  const { pokemons, loading, error, page, limit, search } = useAppSelector((state) => state.pokemon);

  useEffect(() => {
    dispatch(fetchPokemons({ page, limit }));
  }, [dispatch, page, limit]);

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      {loading && (
        <div className="text-center mb-4">Cargando Pokémon...</div>
      )}

      {filteredPokemons.length === 0 && !loading && (
        <div className="text-center">No se encontraron Pokémon</div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </>
  );
}