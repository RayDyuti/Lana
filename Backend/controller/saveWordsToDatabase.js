import { fetchWordDetails } from './fetchWordDetails.js';
import { getDB } from '../utils/databaseUtil.js'; // Import MongoDB utility
import list from '../sharedlistobjectdetection.js';

async function saveWordsToDatabase(req, res, next) {
  try {
    // Fetch word details using OpenAI
    const wordObjects = await fetchWordDetails(list);

    // Get the MongoDB database instance
    const db = getDB();

    // Collections
    const flashcardCollection = db.collection('Flashcard');
    const currentSetCollection = db.collection('CurrentSet');

    // Iterate over the JSON list and insert each document
    for (const word of wordObjects) {
      // Insert into the Flashcard collection
      await flashcardCollection.insertOne(word);

      // Insert into the CurrentSet collection
      await currentSetCollection.insertOne(word);
    }

    console.log('Words saved to both Flashcard and CurrentSet collections successfully.');

    // Clear the shared list
    list.length = 0;

    return true;

    // Render the EJS file with a pop-up message
  
  } catch (error) {
    console.error('Error saving words to database:', error.message);
    // Pass error to Express error handler
  }
  
}

export  default saveWordsToDatabase ;
