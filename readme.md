# Pokedex CLI - TypeScript

A command-line interface Pokedex application built with TypeScript as part of the [Boot.dev](https://boot.dev) guided project. This interactive REPL (Read-Eval-Print Loop) allows users to explore the Pokemon world, catch Pokemon, and manage their personal Pokedex using data from the [PokeAPI](https://pokeapi.co/).

## Features

- **Interactive CLI**: Navigate through the Pokemon world directly from your terminal
- **Location Exploration**: Browse through different location areas in the Pokemon world
- **Pokemon Discovery**: Explore areas to find wild Pokemon
- **Catch Mechanics**: Catch Pokemon and add them to your personal Pokedex
- **Pokemon Details**: View detailed information about caught Pokemon including stats, types, height, and weight
- **Caching System**: Efficient data caching to reduce API calls and improve performance
- **REPL Interface**: Easy-to-use command-line interface with helpful commands

## Commands

- `help` - Display available commands and usage information
- `map` - Show the next 20 location areas in the Pokemon world
- `mapb` - Show the previous 20 location areas (map back)
- `explore <location-name>` - View all Pokemon available in a specific location
- `catch <pokemon-name>` - Attempt to catch a Pokemon and add it to your Pokedex
- `inspect <pokemon-name>` - View detailed information about a caught Pokemon
- `pokedex` - List all Pokemon you've caught
- `exit` - Exit the Pokedex CLI

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:

```bash
git clone https://github.com/andreavitali/pokedex-ts-bootdev.git
cd pokedex-ts-bootdev
```

2. Install dependencies:

```bash
npm install
```

3. Run the project:

```bash
npm run dev
```

### Example Session

```bash
Pokedex > help
Welcome to the Pokedex!
Usage:
 catch: Attempt to catch a pokemon
 exit: Exits the Pokedex
 explore: See a list of all Pokemon in a given area
 inspect: Inspect a pokemon
 map: Displays next location areas
 mapb: Displays previous location areas
 pokedex: Shows your pokedex content

Pokedex > map
canalave-city-area
eterna-city-area
pastoria-city-area
...

Pokedex > explore canalave-city-area
Exploring canalave-city-area...
Found Pokemon:
- tentacool
- tentacruel
- staryu
- magikarp
...

Pokedex > catch pikachu
Throwing a Pokeball at pikachu...
pikachu was caught!

Pokedex > inspect pikachu
Name: pikachu
Height: 4
Weight: 60
Stats:
  - hp: 35
  - attack: 55
  - defense: 40
  - special-attack: 50
  - special-defense: 50
  - speed: 90
Types:
  - electric

Pokedex > pokedex
Your Pokedex:
  - pikachu
```

## Technologies Used

- **TypeScript**: Type-safe JavaScript for robust code
- **Node.js**: JavaScript runtime for CLI application
- **PokeAPI**: RESTful API for Pokemon data
- **HTTP Networking**: Fetching and handling API requests
- **Data Caching**: Local caching mechanism for performance optimization
- **Vitest**: Testing

## API Reference

This project uses the [PokeAPI](https://pokeapi.co/) - a free RESTful API for Pokemon data. No API key is required.

## Ideas for Extending the Project

- Simulate battles between pokemon
- Add more unit tests
- Refactor your code to organize it better and make it more testable
- Keep pokemon in a "party" and allow them to level up
- Allow for pokemon that are caught to evolve after a set amount of time
- Persist a user's Pokedex to disk so they can save progress between sessions
- Use the PokeAPI to make exploration more interesting. For example, rather than typing the names of areas, maybe you are given choices of areas and just type "left" or "right"
- Random encounters with wild pokemon
- Adding support for different types of balls (Pokeballs, Great Balls, Ultra Balls, etc), which have different chances of catching pokemon

## License

MIT License - feel free to use this project for learning purposes.

## Acknowledgments

- [Boot.dev](https://boot.dev) for the guided project curriculum
- [PokeAPI](https://pokeapi.co/) for providing free Pokemon data
- The Pokemon Company for creating the Pokemon universe
