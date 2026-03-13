export interface PokemonApiResponse {
  results: PokemonApiResult[]
}

export interface PokemonApiResult {
  name: string
  url: string
}

export interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
}

