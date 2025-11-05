import { State } from "src/state";

export async function commandMap(state: State) {
  const shallowLocations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
  shallowLocations.results.map(l => console.log(l.name));
  state.nextLocationsURL = shallowLocations.next;
  state.prevLocationsURL = shallowLocations.previous;
}

export async function commandMapBack(state: State) {
  if (!state.prevLocationsURL) {
    console.log("You are on the first page");
    return;
  }
  const shallowLocations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  shallowLocations.results.map(l => console.log(l.name));
  state.nextLocationsURL = shallowLocations.next;
  state.prevLocationsURL = shallowLocations.previous;
}
