// =====================
// EMBED BOT (By ZenTheCosmic - UPGRADE)
// =====================
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// =====================
// READY
// =====================
client.once("ready", () => {
  console.log(`[READY] Logged in as ${client.user.tag}`);
});

// =====================
// WELCOME (FIXED)
// =====================
client.on("guildMemberAdd", async (member) => {
  console.log(`[JOIN] ${member.user.tag} joined`);

  const channel = member.guild.channels.cache.get("1434403930653069430");

  if (!channel) {
    console.log("[ERROR] Welcome channel not found or no access");
    return;
  }

  const embed = new EmbedBuilder()
    .setColor("#ff00e5")
    .setTitle(`🎉 Welcome to ${member.guild.name}!`)
    .setDescription(
`Welcome <@${member.id}>!

You’ve entered the **Zeraya Legacy Application Hub** — complete your application to be considered for the main server.

━━━━━━━━━━━━━━━━━━━━━━

📌 **Getting Started**
• Read the rules in <#1496076944704405555>  
• Complete the whitelist application  
• Stay active and respectful  

━━━━━━━━━━━━━━━━━━━━━━

🌟 **Community Guidelines**
• Respect everyone  
• No toxicity or drama  
• Follow all server rules  

━━━━━━━━━━━━━━━━━━━━━━

📬 Complete your application to get access to the main server.`
    )
    .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
    .setFooter({ text: `Member #${member.guild.memberCount}` })
    .setTimestamp();

  try {
    await channel.send({ embeds: [embed] });
  } catch (err) {
    console.log("[ERROR SENDING WELCOME]", err);
  }
});

// =====================
// LEAVE (FIXED)
// =====================
client.on("guildMemberRemove", async (member) => {
  console.log(`[LEAVE] ${member.user.tag} left`);

  const channel = member.guild.channels.cache.get("1489566955290755203");

  if (!channel) {
    console.log("[ERROR] Leave channel not found or no access");
    return;
  }

  const embed = new EmbedBuilder()
    .setColor("#FF0000")
    .setTitle(`👋 Goodbye from ${member.guild.name}`)
    .setDescription(
`👋 Goodbye <@${member.id}>

${member.user.username} has left the **Zeraya Legacy Application Hub**.

━━━━━━━━━━━━━━━━━━━━━━

We hope you had a great time with us.  
You're always welcome to return anytime.

🚀 Stay safe and keep building your journey.`
    )
    .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
    .setTimestamp();

  try {
    await channel.send({ embeds: [embed] });
  } catch (err) {
    console.log("[ERROR SENDING LEAVE]", err);
  }
});

// =====================
// EMBED COMMAND (UNCHANGED)
// =====================
client.on("messageCreate", async (message) => {
  if (!message.guild || message.author.bot) return;

  if (!message.content.startsWith("!embed")) return;

  console.log(`[COMMAND] ${message.author.tag}: ${message.content}`);

  let content = message.content.slice(7).trim();
  const args = content.split("|").map(a => a.trim());

  let color = "#480FB4";
  let title, description;
  let showIcon = false;

  let authorName, authorIcon;
  let thumbnail, image;
  let footerText, footerIcon;

  if (args[0]?.startsWith("#")) {
    color = args[0];
    title = args[1];
    description = args[2];
  } else {
    title = args[0];
    description = args[1];
  }

  args.forEach(arg => {
    const lower = arg.toLowerCase();

    if (lower === "icon") showIcon = true;
    if (lower.startsWith("author:")) authorName = arg.slice(7).trim();
    if (lower.startsWith("authoricon:")) authorIcon = arg.slice(11).trim();
    if (lower.startsWith("thumbnail:")) thumbnail = arg.slice(10).trim();
    if (lower.startsWith("image:")) image = arg.slice(6).trim();
    if (lower.startsWith("footer:")) footerText = arg.slice(7).trim();
    if (lower.startsWith("footericon:")) footerIcon = arg.slice(11).trim();
  });

  if (!title || !description) {
    console.log("[ERROR] Invalid embed format");
    return message.reply("Use: !embed #color | Title | Description");
  }

  const embed = new EmbedBuilder()
    .setColor(color)
    .setTitle(title)
    .setDescription(description);

  if (showIcon) {
    embed.setThumbnail(message.author.displayAvatarURL({ dynamic: true }));
  }

  if (authorName) {
    embed.setAuthor({
      name: authorName,
      iconURL: authorIcon || undefined
    });
  }

  if (thumbnail) embed.setThumbnail(thumbnail);
  if (image) embed.setImage(image);

  if (footerText) {
    embed.setFooter({
      text: footerText,
      iconURL: footerIcon || undefined
    });
  }

  try {
    await message.delete().catch(() => {
      console.log("[WARN] Failed to delete message");
    });

    await message.channel.send({ embeds: [embed] });

    console.log("[SUCCESS] Embed sent");
  } catch (err) {
    console.error("[CRASH]", err);
  }
});

// =====================
// LOGIN
// =====================
client.login(process.env.ZenTheCosmic_Bot);
