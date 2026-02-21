import { Client, Users, Storage } from 'node-appwrite';
import fs from 'fs';
import path from 'path';
import speech from '@google-cloud/speech';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async ({ req, res, log, error }) => {
  let transcription = '';

  try {
    // 1. Load credentials explicitly
    const credentialsPath = path.join(__dirname, '../application_default_credentials.json');
    const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
    
    // 2. Use Beta Client (REQUIRED for MP3) with credentials
    const client = new speech.v1p1beta1.SpeechClient({ credentials });
    
    const appwriteClient = new Client()
      .setEndpoint('https://fra.cloud.appwrite.io/v1')
      .setProject('696ddda6001b28f2352e');
    
    const storage = new Storage(appwriteClient);
    
    const fileBuffer = await storage.getFileDownload(
      '69874b0a001ba4dd729c',
      '69874b28000b9953b96a'
    );
    
    const audio = {
      content: Buffer.from(fileBuffer).toString('base64'),
    };
    
    const config = {
      encoding: 'MP3',        // 3. Must be 'MP3'
      sampleRateHertz: 8000,
      languageCode: 'en-GB',
    };
    
    const [speechResponse] = await client.recognize({ config, audio });
    
    transcription = speechResponse.results
      .map(result => result.alternatives[0].transcript)
      .join('\n');
      
  } catch (err) {
    error(err.message);
    return res.json({ error: err.message }, 500);
  }

  return res.json({
    transcription: transcription,
    url: (req.url),                         // Full URL, for example: http://awesome.appwrite.io:8000/v1/hooks?limit=12&offset=50
 

    
  });
};
/*
    body: (req.bodyText),                    // Raw request body, contains request data
    json: (JSON.stringify(req.bodyJson)),    // Object from parsed JSON request body, otherwise string
    headers: (JSON.stringify(req.headers)),     // String key-value pairs of all request headers, keys are lowercase
    method: (req.scheme),                      // Value of the x-forwarded-proto header, usually http or https
    reMethod: (req.method),                      // Request method, such as GET, POST, PUT, DELETE, PATCH, etc.
    url: (req.url),                         // Full URL, for example: http://awesome.appwrite.io:8000/v1/hooks?limit=12&offset=50
    hostname: (req.host),                        // Hostname from the host header, such as awesome.appwrite.io
    port: (req.port),                        // Port from the host header, for example 8000
    path: (req.path),                        // Path part of URL, for example /v1/hooks
    query: (req.queryString),                 // Raw query params string. For example "limit=12&offset=50"
    parsed: (JSON.stringify(req.query)),       // Parsed query params. For example, req.query.limit
*
