import { State } from "src/state";

export async function commandExplore(state: State, locationName: string) {
  console.log(`Exploring ${locationName}...`);
  const location = await state.pokeAPI.fetchLocation(locationName);
  if (location.pokemon_encounters.length > 0) {
    console.log("Found pokemon:");
    location.pokemon_encounters.map(p => console.log(` - ${p.pokemon.name}`));
  } else {
    console.log("No pokemon found");
  }
}
