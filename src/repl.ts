import { State } from "./state";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter(s => s != "");
}

export async function startREPL(state: State): Promise<void> {
  state.readline.prompt();
  state.readline.on("line", async input => {
    const cleanedInput = cleanInput(input);
    if (cleanedInput.length > 0) {
      const command = state.commands[cleanedInput[0]];
      const extraArgs = cleanedInput.slice(1);
      if (command) {
        try {
          await command.callback(state, ...extraArgs);
        } catch (error) {
          console.log(error);
        }
      } else {
        console.log(`Unknown command: "${command}". Type "help" for a list of valid commands.`);
      }
      state.readline.prompt();
    }
  });
}
