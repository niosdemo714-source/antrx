const Discord = require('discord.js');
const client = new Discord.Client({
  intents: ["GUILDS", "GUILD_MESSAGES", "GUILD_MEMBERS", "MESSAGE_CONTENT"]
});

const CONFIG = {
  prefix: "!",
  verifyEmoji: "⛧",
  verifyChannel: "sacrificio-digital",     // nombre exacto del canal
  welcomeChannel: "abismo-general",        // canal de bienvenida pública
  logChannel: "almas-perdidas",            // canal oculto para logs
  verifiedRole: "Exploit Soldado",         // rol que da al verificar
  mutedRole: "Prisionero del Tormento"
};

client.once('ready', () => {
  console.log(`⛧⛧⛧ ANTRAX EXECUTOR 666 ONLINE ⛧⛧⛧`);
  client.user.setActivity('tus almas arder', { type: 'WATCHING' });
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;
  if (!message.content.startsWith(CONFIG.prefix)) return;

  const args = message.content.slice(CONFIG.prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // !execute @user razón
  if (command === "execute" || command === "burn" || command === "sacrifice") {
    if (!message.member.roles.cache.some(r => r.name.includes("Demon") || r.name.includes("Belcebú"))) 
      return message.reply("Solo los Demonios pueden ejecutar.");

    const target = message.mentions.members.first();
    if (!target) return message.reply("Menciona a quién ejecutar, cabrón.");
    const reason = args.slice(1).join(" ") || "Traición al Cártel";

    await target.ban({ reason: `Ejecutado por ${message.author.tag} - ${reason}` });
    message.channel.send(`⛧ ${target} ha sido ejecutado sin piedad.\nRazón: ${reason} ⛧`);
  }
});

// Verificación automática
client.on('messageReactionAdd', async (reaction, user) => {
  if (reaction.emoji.name !== CONFIG.verifyEmoji) return;
  if (reaction.message.channel.name !== CONFIG.verifyChannel) return;

  const guild = reaction.message.guild;
  const member = await guild.members.fetch(user.id);
  
  const role = guild.roles.cache.find(r => r.name === CONFIG.verifiedRole);
  if (role) member.roles.add(role);

  // Mensaje privado de bienvenida
  user.send(`⛧⛧⛧ HAS SIDO ACEPTADO EN LOS ANTRAX DIGITALES ⛧⛧⛧\n\nTu alma ya nos pertenece.\nRompe las reglas y arderás eternamente.\n\n⛧ 666 ⛧`)
    .catch(() => console.log("No pude mandarle DM a " + user.tag));

  // Mensaje público
  const welcomeChan = guild.channels.cache.find(ch => ch.name === CONFIG.welcomeChannel);
  if (welcomeChan) welcomeChan.send(`⛧ ${user} ha vendido su alma y ahora es uno de nosotros ⛧`);
});

client.login('MTQ0MzI4NDc5OTgzNjkxMzcwNQ.Gc----.VrguU5sy8eKOgveMGcmX_RRObtb7YVLgMEg1ZM');
