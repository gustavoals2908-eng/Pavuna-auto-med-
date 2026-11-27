const {
  Client,
  GatewayIntentBits,
  EmbedBuilder
} = require('discord.js');

const { criarPainel } = require('./painel');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

let fila = [];

client.once('ready', () => {
  console.log(`💜 ${client.user.tag} está online!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    return message.reply('💜 Pavuna está funcionando!');
  }

  if (message.content === '!painel') {
    return message.reply(criarPainel());
  }

  if (message.content === '!fila') {
    const nomes = fila.length
      ? fila.map((id, i) => `${i + 1}. <@${id}>`).join('\n')
      : 'A fila está vazia.';

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor('#8000FF')
          .setTitle('💜 FILA PAVUNA')
          .setDescription(nomes)
      ]
    });
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'fila') {
    if (fila.includes(interaction.user.id)) {
      return interaction.reply({
        content: 'Você já está na fila!',
        ephemeral: true
      });
    }

    fila.push(interaction.user.id);

    return interaction.reply({
      content: '💜 Você entrou na fila da Pavuna!',
      ephemeral: true
    });
  }

  if (interaction.customId === 'sorteio') {
    if (fila.length < 2) {
      return interaction.reply({
        content: 'São necessários pelo menos 2 jogadores!',
        ephemeral: true
      });
    }

    const jogadores = [...fila].sort(() => Math.random() - 0.5);
    const metade = Math.ceil(jogadores.length / 2);

    const time1 = jogadores.slice(0, metade);
    const time2 = jogadores.slice(metade);

    fila = [];

    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor('#8000FF')
          .setTitle('🎲 SORTEIO PAVUNA')
          .addFields(
            {
              name: '💜 EQUIPE 1',
              value: time1.map(id => `<@${id}>`).join('\n')
            },
            {
              name: '💜 EQUIPE 2',
              value: time2.map(id => `<@${id}>`).join('\n') || 'Sem jogadores'
            }
          )
      ]
    });
  }

  if (interaction.customId === 'resultados') {
    return interaction.reply({
      content: '🏆 Sistema de resultados da Pavuna em desenvolvimento!',
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
