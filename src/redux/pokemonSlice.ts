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
  search: string;
}

const initialState: PokemonState = {
  pokemons: [],
  loading: false,
  error: null,
  page: 1,
  limit: 6,
  search: ""
};

export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async ({ page, limit }: { page: number; limit: number }) => {
    const offset = (page - 1) * limit;
    const pokemons = await getPokemons(limit, offset);
    return pokemons;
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
        state.pokemons = action.payload;
      })
      .addCase(fetchPokemons.rejected, (state) => {
        state.loading = false;
        state.error = "Error fetching Pokémon";
      });
  }
});

export const { setPage, setSearch } = pokemonSlice.actions;

export default pokemonSlice.reducer;