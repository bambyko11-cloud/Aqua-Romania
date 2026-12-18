/**
 * Example Addon - Simple MessageCreate Handler
 * 
 * This is a minimal example showing how to create an addon
 * that responds to messages. The dashboard integration is
 * handled separately in the dashboard/ folder.
 */

module.exports = {
    name: 'ExampleAddon',
    version: '1.0.0',
    description: 'A simple example addon demonstrating the Event API',
    author: 'DrakoBot',
    
    run: async (client, eventManager) => {
        console.log(`[ExampleAddon] Addon loaded! Bot is ready as ${client.user.tag}`);
    },
    
    events: {
        'discord:messageCreate': async (eventData, context) => {
            const { message } = eventData;
            
            // Ignore bot messages
            if (message.author.bot) return;
            
            // Simple command example
            if (message.content.toLowerCase() === '!example') {
                await message.reply('Hello! The example addon is working! 🎉');
            }
            
            // Ping command
            if (message.content.toLowerCase() === '!ping') {
                const sent = await message.reply('Pinging...');
                const latency = sent.createdTimestamp - message.createdTimestamp;
                await sent.edit(`Pong! 🏓 Latency: ${latency}ms`);
            }
        }
    }
};
