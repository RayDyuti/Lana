
import Word from '../word.js'; // Ensure the Word class is exported correctly
import ollama from 'ollama';
import { getDB } from '../utils/databaseUtil.js';

async function fetchWordDetails(list) {
    const db = getDB();
    // Collections
    const UsersetCollection = db.collection('Userset');
    const latestData = await UsersetCollection.find().sort({ _id: -1 }).limit(1).toArray();
    console.log('Latest Data:', JSON.stringify(latestData[0]["languagePreference"]));
    const targetLanguage = JSON.stringify(latestData[0]["languagePreference"]);
  try {
      // Generate the prompt
      const prompt = `Generate a list of exactly 5 detailed JSON objects of related words for the word ${list[0]} in the target language ${targetLanguage}.
Each object should strictly follow the structure below, with valid JSON syntax:
[
  {
    "id": "unique-identifier",
    "word": "Related word - 1 in ${targetLanguage}",
    "meaning": "The meaning of the word in English",
    "pronunciation": "How the word is pronounced in ${targetLanguage}",
    "usage": "An example sentence using the word in ${targetLanguage}",
    "derivedFrom": "The origin or source of the word"
  },
  {
    "id": "unique-identifier",
    "word": "Related word - 2 in ${targetLanguage}",
    "meaning": "The meaning of the word in English",
    "pronunciation": "How the word is pronounced in ${targetLanguage}",
    "usage": "An example sentence using the word in ${targetLanguage}",
    "derivedFrom": "The origin or source of the word"
  },
  {
    "id": "unique-identifier",
    "word": "Related word - 3 in ${targetLanguage}",
    "meaning": "The meaning of the word in English",
    "pronunciation": "How the word is pronounced in ${targetLanguage}",
    "usage": "An example sentence using the word in ${targetLanguage}",
    "derivedFrom": "The origin or source of the word"
  },
  {
    "id": "unique-identifier",
    "word": "Related word - 4 in ${targetLanguage}",
    "meaning": "The meaning of the word in English",
    "pronunciation": "How the word is pronounced in ${targetLanguage}",
    "usage": "An example sentence using the word in ${targetLanguage}",
    "derivedFrom": "The origin or source of the word"
  },
  {
    "id": "unique-identifier",
    "word": "Related word - 5 in ${targetLanguage}",
    "meaning": "The meaning of the word in English",
    "pronunciation": "How the word is pronounced in ${targetLanguage}",
    "usage": "An example sentence using the word in ${targetLanguage}",
    "derivedFrom": "The origin or source of the word"
  }
]
Ensure that the response contains valid ${targetLanguage} words related to the input word ${list[0]}, with accurate meanings, pronunciations, and usage examples in Spanish. Do not include any additional text outside of this list. Only output the list in valid JSON format.
      `;

const message = { role: 'user', content: prompt };
let fullResponse = '';

// Stream the response and accumulate it
const response = await ollama.chat({ model: 'llama3.2', messages: [message], stream: true });
for await (const part of response) {
  fullResponse += part.message.content;
}
console.log(fullResponse);

try {
  // Parse the accumulated response into JSON
  const jsonObjects = JSON.parse(fullResponse);

  // Map the JSON objects to Word instances
  const wordObjects = jsonObjects.map(
    (data) =>
      new Word(
        data.word,
        data.meaning,
        data.pronunciation,
        data.usage,
        data.derivedFrom
      )
  );

  // Clear the list after processing
  list.length = 0;

  // Return the mapped word objects
  return wordObjects;

} catch (error) {
  const abc = fetchWordDetails(list);
  return abc;
  console.error('Error parsing JSON response:', error);
  throw new Error('Failed to parse the response as JSON');
}

      
    
  } catch (error) {
    console.error("Error fetching data:", error.message);
    throw error;
  }
}

export { fetchWordDetails };
