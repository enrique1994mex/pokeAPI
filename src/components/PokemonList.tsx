import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchPokemons } from "../redux/pokemonSlice";

export function PokemonList() {
  const dispatch = useAppDispatch();
  const { pokemons, loading, error } = useAppSelector((state) => state.pokemon);

  useEffect(() => {
    dispatch(fetchPokemons({ page: 1, limit: 6 }));
  }, [dispatch]);

  if (loading) {
    return <div>Cargando Pokémon...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  console.log(pokemons);

  return (
    <div>
      <h2>Lista de Pokémon</h2>
      {/* Aquí se mostrarán los Pokémon */}
    </div>
  );
}