export interface PokemonApiResponse {
  results: PokemonApiResult[]
  count: number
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

