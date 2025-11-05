import { State } from "src/state";

export async function commandCatch(state: State, pokemonName: string) {
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  const catched = Math.random() * pokemon.base_experience < 20;
  if (catched) {
    state.pokedex[pokemonName] = pokemon;
    console.log(`${pokemonName} was caught!`);
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
