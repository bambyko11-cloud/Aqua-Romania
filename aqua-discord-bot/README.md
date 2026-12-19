# Aqua Romania Discord Bot

Custom Discord.js v14 bot. This folder is independent from the existing Drako bot.

## Features
- Autorole on member join
- Welcome messages
- Ticket panel with private support channels, close button and HTML transcript
- Giveaways with join button, persistent storage and winner selection
- Moderation: /ban, /kick, /timeout, /purge
- Utility: /ping, /serverinfo, /userinfo, /poll, /announce
- Suggestions channel posting
- Configurable audit log channel
- Persistent JSON storage in ./data

## Requirements
- Node.js 20+
- Discord bot token
- Bot invited with applications.commands and the permissions described below

## Install
1. Copy .env.example to .env and fill in DISCORD_TOKEN and CLIENT_ID.
2. Optional: set GUILD_ID for instant command registration in one server while testing.
3. Run `npm install`.
4. Run `npm start`. Slash commands register automatically when the bot starts.

## Discord Developer Portal
Enable **Server Members Intent** under Bot > Privileged Gateway Intents.
Invite with scopes: `bot`, `applications.commands`.
Recommended permissions: Manage Roles, Manage Channels, View Channels, Send Messages, Embed Links, Attach Files, Read Message History, Manage Messages, Moderate Members, Kick Members, Ban Members.

## Setup inside Discord
- `/setup autorole role:@Member`
- `/setup welcome channel:#welcome message:... `
- `/setup logs channel:#mod-logs`
- `/setup suggestions channel:#suggestions`
- `/ticketpanel` (posts a panel in the current channel)
- `/giveaway duration:1h winners:1 prize:...`

The bot role must be above the role it assigns. Ticket transcripts are uploaded to the configured logs channel when a ticket is closed. Giveaways are stored and restored after restart.

## Hosting
Set the server startup command to `node aqua-discord-bot/index.js` if launching from repository root, or set the working directory to this folder and use `node index.js`.
Do not put your token in GitHub. Use the hosting panel's environment variables.
