import { State } from "src/state";

export async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");
  for (const c in state.commands) {
    console.log(`${state.commands[c].name}: ${state.commands[c].description}`);
  }
}
