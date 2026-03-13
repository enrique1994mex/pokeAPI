import { SearchBar } from "../components/SearchBar";
import { PokemonList } from "../components/pokemonList";
import { Pagination } from "../components/Pagination";

export function Home() {
  return (
    <div>
      <h1>Pokémon App</h1>
      <SearchBar />
      <PokemonList />
      <Pagination />
    </div>
  );
}