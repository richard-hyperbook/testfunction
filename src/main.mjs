import { Client, Users, Storage } from 'node-appwrite';
import fs from 'fs';    //xx
import speech from '@google-cloud/speech';
process.env.GOOGLE_APPLICATION_CREDENTIALS = './application_default_credentials.json';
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
const audio = await storage.getFileDownload({
    bucketId: '69874b0a001ba4dd729c',
    fileId: '69874b28000b9953b96a'
});
console.log('(ST3)');
console.log(audio);
console.log('(ST3B)')
const encoding = 'MPEG';
const sampleRateHertz = 8000;
const languageCode = 'en-US';
/*
 const parent = 'projects/nodal-listener-486609-k4/locations/global/recognizers/_';
 const request = {
      parent,
    };

    const iterable = client.listRecognizers(request);
    for await (const response of iterable) {
        console.log(response);
    }

*/
console.log('(ST3C)')
const config = {
  encoding: encoding,
  sampleRateHertz: sampleRateHertz,
  languageCode: languageCode,
 recognizer: 'projects/nodal-listener-486609-k4/locations/global/recognizers/_',
};``
console.log('(ST4)');
const speechRequest = {
 
  config: config,
  audio: audio,
// uri: 'https://fra.cloud.appwrite.io/v1/storage/buckets/69874b0a001ba4dd729c/files/69874b28000b9953b96a/view?project=696ddda6001b28f2352e&mode=admin'
 //uri: 'https://fra.cloud.appwrite.io/v1/storage/buckets/69874b0a001ba4dd729c/files/698b68e60016b91efcc5/view?project=696ddda6001b28f2352e&mode=admin'
};
console.log('(ST5B)');

try{
/*
const [speechResponse] = await client.recognize(speechRequest);
 const transcription = speechResponse.results
   .map(result => result.alternatives[0].transcript)
   .join('\n');
  console.log('(ST6)');
 console.log('Transcription: ', transcription);
 */



// Imports the Google Cloud client library
//const speechx = require('@google-cloud/speech');
  const gcsUri = 'gs://cloud-samples-data/speech/brooklyn_bridge.raw';
  const audiox = {
    uri: gcsUri,
  };
 console.log('(ST90)');
  const configx = {
    encoding: 'LINEAR16',
    sampleRateHertz: 16000,
    languageCode: 'en-US',
  };
 console.log('(ST91)');
  const requestx = {
    audio: audiox,
    config: configx,
  };
console.log('(ST92)');
  // Detects speech in the audio file
 /*const [responsex]=*/ /*await*/ /*client.recognize(requestx);*/
 console.log('(ST93A)'); 
// const transcriptionx = responsex.results
  //    .map(result => result.alternatives[0].transcript)
    //  .join('\n');
 // console.log(`(ST94) Transcription: ${transcriptionx}`);



const iterable = speechClient.listRecognizersAsync(request);
    for await (const response of iterable) {
        console.log('(ST100)');
        console.log(response);
    }


 
console.log('(ST7)');
} catch (error) {
  console.log('(ST20)');
  console.log(error);
}

  if (req.path === "/ping") {
    return res.text("Pong");
  }

  return res.json({
    motto: "Build like a team of hundreds_",
    learn: "https://appwrite.io/docs",
    connect: "https://appwrite.io/discord",
    getInspired: "transcription 2",
  });
};

