import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Pokemon } from "../types/pokemon";
import { getPokemons } from "../services/pokemonApi";

interface PokemonState {
  pokemons: Pokemon[];
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
  total: number;
  search: string;
}

const initialState: PokemonState = {
  pokemons: [],
  loading: false,
  error: null,
  page: 1,
  limit: 6,
  total: 0,
  search: ""
};

export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async ({ page, limit }: { page: number; limit: number }) => {
    const offset = (page - 1) * limit;
    const data = await getPokemons(limit, offset);
    return {
      pokemons: data.results,
      total: data.count
    };
  }
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.loading = false;
        state.pokemons = action.payload.pokemons;
        state.total = action.payload.total;
      })
      .addCase(fetchPokemons.rejected, (state) => {
        state.loading = false;
        state.error = "Error fetching Pokémon";
      });
  }
});

export const { setPage, setSearch } = pokemonSlice.actions;

export default pokemonSlice.reducer;