const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`💜 ${client.user.tag} está online!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('💜 Pavuna Auto Med está funcionando!');
  }

  if (message.content === '!painel') {
    message.reply('💜 Bem-vindo ao sistema Pavuna! Painel em desenvolvimento.');
  }
});

client.login(process.env.DISCORD_TOKEN);
