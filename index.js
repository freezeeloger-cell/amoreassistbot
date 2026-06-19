const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.on("chat_member", (ctx) => {
  const member = ctx.chatMember;

  const isNewMember =
    member.new_chat_member.status === "member" &&
    (member.old_chat_member.status === "left" ||
      member.old_chat_member.status === "kicked");

  if (!isNewMember) return;

  const user = member.new_chat_member.user;
  const name = user.username
    ? `@${user.username}`
    : user.first_name || "участник";

  ctx.telegram.sendMessage(
    member.chat.id,
    `Добро пожаловать в AMORE, ${name}! 👋\n\nЕсли у вас есть или возникнут вопросы — смело задавайте, мы с радостью поможем 🙌`
  );
});

bot.launch({ allowedUpdates: ["chat_member"] });

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));

console.log("AMORE Welcome Bot запущен");
