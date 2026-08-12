import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const cleaned = input.trim().toLowerCase();

  if (cleaned === "") {
    return [];
  }

  return cleaned.split(/\s+/);
}

export async function startREPL(state: State): Promise<void> {
  state.readline.prompt();

  state.readline.on("line", async (input: string) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      state.readline.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);

    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.readline.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (error) {
      console.error(error);
    }

    state.readline.prompt();
  });
}
