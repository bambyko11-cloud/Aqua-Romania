const { SlashCommandBuilder, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('test')
        .setDescription('Example addon command demonstrating slash command integration'),
    
    async execute(interaction, client) {
        let addonInfo = '';
        if (global.addonLoader) {
            const stats = global.addonLoader.getStats();
            addonInfo = `\n\n📊 **Addon System Stats:**\n• Total Addons: ${stats.totalLoadedAddons}\n• Events Available: ${stats.totalEvents}`;
        }
        
        await interaction.reply({ 
            content: `✅ **Test Command Working!**\n\nThis is a test command from the example addon.${addonInfo}`, 
            flags: MessageFlags.Ephemeral
        });
    }
}