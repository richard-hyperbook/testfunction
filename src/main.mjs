import { Client, Users, Storage } from 'node-appwrite';

// Imports the Google Cloud client library
// const fs = require('fs');
// const speech = require('@google-cloud/speech');

import fs from 'fs';
import speech from '@google-cloud/speech';
const client = new speech.SpeechClient();
const appwriteClient = new sdk.Client()
    .setEndpoint('https://fra.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('696ddda6001b28f2352e') // Your project ID
    .setSession(''); // The user session to authenticate with

const storage = new sdk.Storage(appwriteClient);

async function  speechlocal () {

console.log('(ST20)');
const filename = 'xmas1.mp3';
const encoding = 'MP3';
const sampleRateHertz = 8000;
const languageCode = 'en-GB';

const config = {
  encoding: encoding,
  sampleRateHertz: sampleRateHertz,
  languageCode: languageCode,
};


const audio = await storage.getFile({
    bucketId: '69874b0a001ba4dd729c',
    fileId: '69874b28000b9953b96a'
});



console.log('(ST21)');
// console.log(audio);
/*
const audio = {
  content: fs.readFileSync(filename).toString('base64'),
};

const request = {
  config: config,
  audio: audio,
};

// Detects speech in the audio file
const [response] = await client.recognize(request);
const transcription = response.results
  .map(result => result.alternatives[0].transcript)
  .join('\n');
console.log('Transcription: ', transcription);
*/
}

//  log('(ST1)');
// async function  speechlocal () {
// console.log('(ST10)');
// }

 console.log('(ST1C)');
// This Appwrite function will be executed every time your function is triggered
export default async ({ req, res, log, error }) => {
  // You can use the Appwrite SDK to interact with other services
  // For this example, we're using the Users service
   console.log('(ST2)');
  const client = new Client()
    .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
    .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
    .setKey(req.headers['x-appwrite-key'] ?? '');
  const users = new Users(client);
 console.log('(ST3)');
  try {
    const response = await users.list();
    // Log messages and errors to the Appwrite Console
    // These logs won't be seen by your end users
    log(`Total users: ${response.total}`);
  } catch(err) {
    error("Could not list users: " + err.message);
  }

  console.log('(ST4)');
  speechlocal();
  console.log('(ST5)');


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
    getInspired: "https://builtwith.appwrite.io",
  });
};
