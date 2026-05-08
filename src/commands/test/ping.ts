import { SlashCommand } from "@/types/slashCommand";

export const pingCommand: SlashCommand = {
    name: 'ping',
    description: 'Replies with Pong!',
	execute: async (client, interaction) => {
		await interaction.reply('Pong!');
	}
}