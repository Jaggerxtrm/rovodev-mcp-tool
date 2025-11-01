import { z } from "zod";
import { CLI } from "../constants.js";
import { executeSimpleCommand } from "../utils/rovodevExecutor.js";
/**
 * Ping tool - simple echo test
 */
export const pingTool = {
    name: "ping",
    description: "Echo a message to test the connection",
    category: "simple",
    zodSchema: z.object({
        prompt: z.string().optional().default("Rovodev Pong!").describe("Message to echo")
    }),
    execute: async (args) => {
        const message = args.prompt || "Rovodev Pong!";
        return executeSimpleCommand(CLI.COMMANDS.ECHO, [message]);
    },
    prompt: {
        name: "ping",
        description: "Test the connection with a simple echo",
        arguments: [
            {
                name: "prompt",
                description: "Optional message to echo (defaults to 'Rovodev Pong!')",
                required: false
            }
        ]
    }
};
/**
 * Help tool - show rovodev CLI help
 */
export const helpTool = {
    name: "Help",
    description: "Display rovodev CLI help information",
    category: "simple",
    zodSchema: z.object({}),
    execute: async () => {
        return executeSimpleCommand(CLI.COMMANDS.ROVODEV, ["--help"]);
    },
    prompt: {
        name: "help",
        description: "Show rovodev CLI help and available options",
        arguments: []
    }
};
//# sourceMappingURL=simple-tools.js.map