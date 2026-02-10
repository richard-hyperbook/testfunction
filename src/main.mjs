import { Client, Users, Storage } from 'node-appwrite';
import fs from 'fs';
import speech from '@google-cloud/speech';
 console.log('(ST0)');
export default async ({ req, res, log, error }) => {
console.log('(ST1)');
const client = new speech.SpeechClient();
const appwriteClient = new Client()
.setEndpoint('https://fra.cloud.appwrite.io/v1')
    .setProject('696ddda6001b28f2352e')
    //.setKey(req.headers['x-appwrite-key'] ?? '');
const storage = new Storage(appwriteClient);
console.log('(ST2)');
const audio = await storage.getFile({
    bucketId: '69874b0a001ba4dd729c',
    fileId: '69874b28000b9953b96a'
});
console.log('(ST3)');
const filename = 'xmas1.mp3';
const encoding = 'MP3';
const sampleRateHertz = 8000;
const languageCode = 'en-GB';
const config = {
  encoding: encoding,
  sampleRateHertz: sampleRateHertz,
  languageCode: languageCode,
};``
console.log('(ST4)');
const speechRequest = {
  config: config,
  audio: audio,
};
console.log('(ST5)');

try{
 const name = 'abc123';
  async function callGetConfig() {
    // Construct request
    const request = {
      name,
    };
  }
var request;
 
 const response = await client.getConfig(request);
    console.log(response);
 /*
const [speechResponse] = await client.recognize(speechRequest);
 const transcription = speechResponse.results
   .map(result => result.alternatives[0].transcript)
   .join('\n');
  console.log('(ST6)');
 console.log('Transcription: ', transcription);
 */
console.log('(ST7)');
} catch (error) {
  console.log('(ST20)');
  console.log(error);
}

  // The req object contains the request data
  if (req.path === "/ping") {
    // Use res object to respond with text(), json(), or binary()
    // Don't forget to return a response!
    return res.text("Pong");
  }

  return res.json({
    motto: "Build like a team of hundreds_",
    learn: "https://appwrite.io/docs",
    connect: "https://appwrite.io/discord",
    //getInspired: transcription,
  });
};

