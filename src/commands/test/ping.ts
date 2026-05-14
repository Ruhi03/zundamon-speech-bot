import { SlashCommand } from "@/types/slashCommand.js";

export const pingCommand: SlashCommand = {
    name: 'ping',
    description: 'Replies with Pong!',
	execute: async (client, interaction) => {
		await interaction.reply('Pong!');
	}
}