import TelegramBot from "node-telegram-bot-api";
import envs from "../config/env";
import ideaCommand from './commands/idea';
import postCommand from "./commands/post";

const token = envs.TELEGRAM_BOT_TOKEN;

const bot = new TelegramBot(token, { polling: true });

console.log('Telegram bot starting...');

bot.getMe().then((me) => {
  console.log(`Bot started: @${me.username}`);
});

bot.onText(/\/ping/, (msg) => {
  console.log('sent pong')
  bot.sendMessage(msg.chat.id, "pong");
});

ideaCommand(bot);
postCommand(bot);

// bot.onText(/\/echo (.+)/, (msg, match) => {
//     const chatId = msg.chat.id;
//     if (!match) return; // guard against null match
//     const resp = match[1]; // the captured "whatever"

//     // send back the matched "whatever" to the chat
//     bot.sendMessage(chatId, resp);
// });

export default bot;