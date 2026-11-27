const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

function criarPainel() {
  const embed = new EmbedBuilder()
    .setColor('#8000FF')
    .setTitle('💜 PAVUNA AUTO MED')
    .setDescription(
      'Bem-vindo ao sistema oficial da Pavuna!\n\n' +
      '🎮 Organize suas partidas gratuitas.\n' +
      '🎲 Sorteie suas equipes.\n' +
      '🏆 Consulte os resultados.'
    )
    .setFooter({ text: 'PAVUNA • Sistema Oficial' });

  const linha = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId('fila')
        .setLabel('Organizar fila')
        .setEmoji('🎮')
        .setStyle(ButtonStyle.Primary),

      new ButtonBuilder()
        .setCustomId('sorteio')
        .setLabel('Sortear equipes')
        .setEmoji('🎲')
        .setStyle(ButtonStyle.Primary),

      new ButtonBuilder()
        .setCustomId('resultados')
        .setLabel('Resultados')
        .setEmoji('🏆')
        .setStyle(ButtonStyle.Secondary)
    );

  return {
    embeds: [embed],
    components: [linha]
  };
}

module.exports = { criarPainel };
