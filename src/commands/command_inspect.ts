import { State } from "src/state";

export async function commandInspect(state: State, pokemonName: string) {
  const caughtPokemon = state.pokedex[pokemonName];
  if (caughtPokemon) {
    console.log(`Name: ${caughtPokemon.name}`);
    console.log(`Height: ${caughtPokemon.height}`);
    console.log(`Weight: ${caughtPokemon.weight}`);
    console.log("Stats:");
    caughtPokemon.stats.map(s => console.log(` - ${s.stat.name}: ${s.base_stat}`));
    console.log("Types:");
    caughtPokemon.types.map(t => console.log(` - ${t.type.name}`));
  } else {
    console.log(`You have not caught ${pokemonName}`);
  }
}
