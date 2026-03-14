import { SearchBar } from "../components/SearchBar";
import { PokemonList } from "../components/PokemonList";
import { Pagination } from "../components/Pagination";

export function Home() {
  return (
    <div className="container mx-auto px-6 py-6">
      <h1 className="text-3xl font-bold mb-6">Enrique Antonio Sanchez Sandoval</h1>
      <SearchBar />
      <PokemonList />
      <Pagination />
    </div>
  );
}