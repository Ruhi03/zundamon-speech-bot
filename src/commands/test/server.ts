import { SlashCommand } from "@/types/slashCommand.js";

export const serverCommand: SlashCommand = {
	name: 'server',
	description: 'Provides information about the server.',
	execute: async (client, interaction) => {
		const guild = interaction.guild!;

		await interaction.reply(
			`This server is ${guild.name} and has ${guild.memberCount} members.`,
		);
	}
}