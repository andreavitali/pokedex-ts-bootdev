import { Cache } from "./pokecache";

export type ShallowLocations = {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: Location[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: { name: string; url: string };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: { base_stat: number; stat: { name: string } }[];
  types: { type: { name: string } }[];
};

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(5000); // 5 minutes
  }

  async fetchLocations(pageUrl?: string | null): Promise<ShallowLocations> {
    const baseURL = `${PokeAPI.baseURL}/location-area`;
    const locationsURL = pageUrl ?? baseURL;

    const cacheEntry = this.#cache.get<ShallowLocations>(locationsURL);
    if (cacheEntry) {
      //console.log("Cache HIT for " + locationsURL);
      return cacheEntry;
    }

    const result = await fetch(locationsURL, {
      method: "GET"
    });

    if (!result.ok) throw new Error("API error: " + result.statusText);
    const data = (await result.json()) as ShallowLocations;
    this.#cache.add(locationsURL, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationURL = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cacheEntry = this.#cache.get<Location>(locationURL);
    if (cacheEntry) {
      return cacheEntry;
    }

    const result = await fetch(locationURL, {
      method: "GET"
    });

    if (!result.ok) throw new Error("API error: " + result.statusText);
    const data = (await result.json()) as Location;
    this.#cache.add(locationURL, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const pokemonURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cacheEntry = this.#cache.get<Pokemon>(pokemonURL);
    if (cacheEntry) {
      return cacheEntry;
    }

    const result = await fetch(pokemonURL, {
      method: "GET"
    });

    if (!result.ok) throw new Error("API error: " + result.statusText);
    const data = (await result.json()) as Pokemon;
    this.#cache.add(pokemonURL, data);
    return data;
  }
}
