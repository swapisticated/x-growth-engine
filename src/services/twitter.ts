import { TwitterApi } from "twitter-api-v2";
import env from "../config/env";

// Instantiate with desired auth type (here's Bearer v2 auth)
const twitterClient = new TwitterApi({
  appKey: env.TWITTER_API_KEY,
  appSecret: env.TWITTER_API_SECRET,
  accessToken: env.TWITTER_ACCESS_TOKEN,
  accessSecret: env.TWITTER_ACCESS_SECRET,
});

type MediaIds =
  | [string]
  | [string, string]
  | [string, string, string]
  | [string, string, string, string];

export async function postTweet(text: string) {
  // const results = await twitterClient.v2.tweet(text);
  // console.log(results)
  // console.log('Posted:', results.data);
  // return results.data;
  try {
    const result = await twitterClient.v2.tweet(text);
    console.log("Posted:", result.data);
    return result.data;
  } catch (error) {
    console.error("Twitter Error:", error);
    throw error;
  }
}
 
export async function uploadAllMedia(images: Buffer[]): Promise<string[]> {
  try {
    return await Promise.all(
      images.map((img) => twitterClient.v1.uploadMedia(img, { type: "png" }))
    );
  } catch (error) {
    console.error("Media upload failed:", error);
    throw error;
  }
}

export async function postWithMedia(text: string, mediaIds: string[]) {
  try {
    const result = await twitterClient.v2.tweet({
      text,
      media: { media_ids: mediaIds as MediaIds },
    });
    return result.data;
  } catch (error) {
    console.error("Tweet posting failed:", error);
    throw error;
  }
}

// export async function postTweetAndImages(text: string, images: (Buffer | string)[]) {
//   try{
//       const mediaIds = await Promise.all(
//         // file path
//         // twitterClient.v1.uploadMedia('./my-image.jpg'),
//         // from a buffer, for example obtained with an image modifier package
//         // return twitterClient.v1.uploadMedia(img, { type: 'png' }),
//         images.map(img => {
//             return twitterClient.v1.uploadMedia(img)
//         })
//     );
//      // mediaIds is a string[], can be given to .tweet
//     const result = await twitterClient.v2.tweet({
//         text: text,
//         media: { media_ids: mediaIds as [string] }
//     });
//     return result.data
//   }catch(error){
//     console.log('error:', error)
//     throw error;
//   }
// }
