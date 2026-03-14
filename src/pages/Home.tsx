import { SearchBar } from "../components/SearchBar";
import { PokemonList } from "../components/PokemonList";
import { Pagination } from "../components/Pagination";

export function Home() {
  return (
    <div className="container mx-auto px-4 py-6">
      <SearchBar />
      <PokemonList />
      <Pagination />
    </div>
  );
}