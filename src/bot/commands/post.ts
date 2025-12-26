import TelegramBot from "node-telegram-bot-api";
import { postTweet, uploadAllMedia } from "../../services/twitter";
import { postWithMedia } from "../../services/twitter";
// const waitingForText = new Map<number, boolean>();

const userState = new Map<
  number,
  {
    step: "idle" | "waiting_text" | "waiting_media";
    text?: string;
    media?: Buffer[];
  }
>();

const postCommand = (bot: TelegramBot) => {
  bot.onText(/\/post/, async (msg) => {
    //okay now i want this command to work in steps
    //setstate that flow has started
    const chatId = msg.chat.id;
    userState.set(chatId, { step: "waiting_text" });

    //step 1 - send acknowledgement and text that please input text you want to tweet

    bot.sendMessage(chatId, "send tweet text");
  });

  //step 2 catch input text from telegram
  bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    if (!userState.has(chatId)) return; //return if not in flow
    const state = userState.get(chatId);
    if (msg.text?.startsWith("/")) return;

    //get text
    if (state?.step === "waiting_text") {
      if (!msg.text) return;
      state.text = msg.text;
      state.step = "waiting_media";
      userState.set(chatId, state);

      bot.sendMessage(chatId, "send image(s)");
    }

    if (state?.step === "waiting_media") {
      if (msg.photo) {
        const fileId = msg.photo[msg.photo.length - 1].file_id;
        const fileLink = await bot.getFileLink(fileId);
        const response = await fetch(fileLink);
        const buffer = Buffer.from(await response.arrayBuffer());
        if (!state.media) state.media = []; //initialise aray in map
        state.media.push(buffer);
        userState.set(chatId, state);
      }
    }
  });

  bot.onText(/\/done/, async (msg) => {
    const chatId = msg.chat.id;
    const state = userState.get(chatId);

    if (state?.step === "waiting_media" && state.text) {
      if (state.media && state.media.length > 0) {
        // Step 1: Upload buffers → get media IDs
        const mediaIds = await uploadAllMedia(state.media);

        // Step 2: Post tweet with media IDs
        await postWithMedia(state.text, mediaIds);
      } else {
        // No images → text only
        await postTweet(state.text);
      }

      userState.delete(chatId);
      bot.sendMessage(chatId, "Posted!");
    }
  });

  //step 3 ask for pictures (now)
};
export default postCommand;
