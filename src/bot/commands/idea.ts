import TelegramBot from "node-telegram-bot-api";
import generateIdeas from "../../services/ai";

const ideaCommand = (bot: TelegramBot) => {
  bot.onText(/\/idea (.+)/, async (msg, match) => {
    if(!match) return

    const topic = match[1]

    // bot.sendMessage(msg.chat.id, `cooking idead about ${topic}`);

    const ideas = await generateIdeas(topic);
    bot.sendMessage(msg.chat.id, ideas ?? "No ideas generated");
  });
};

export default ideaCommand;