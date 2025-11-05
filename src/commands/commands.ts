import { CLICommand } from "src/state";
import { commandExit } from "./command_exit";
import { commandHelp } from "./command_help";
import { commandMap, commandMapBack } from "./command_map";
import { commandExplore } from "./command_explore";
import { commandCatch } from "./command_catch";
import { commandInspect } from "./command_inspect";
import { commandPokedex } from "./command_pokedex";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the Pokedex",
      callback: commandExit
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp
    },
    map: {
      name: "map",
      description: "Displays next location areas",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Displays previous location areas",
      callback: commandMapBack
    },
    explore: {
      name: "explore",
      description: "See a list of all Pokemon in a given area",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Attempt to catch a pokemon",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "Shows your pokedex",
      callback: commandPokedex
    }
  };
}
