const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`${client.user.tag} aktif!`);
});

client.login(process.env.MTUxMDE4ODcyODUxMTg5MzUzNA.GuPY3j.Q19SjvpwLoZLUwuhv5X3c3l3ylf5bBNG0Y8NO4);
