import fs from 'fs';
import path from 'path';
import ollama from 'ollama';
import list from '../sharedlistobjectdetection.js';
import saveWordsToDatabase from './saveWordsToDatabase.js'
import Word from '../word.js';

const handleRequest = async (req, res) => {
    const { image } = req.body;
    console.log("Pahuchal baani")

    if (!image) {
      return res.status(400).json({ message: 'No image received' });
    }

    try {
      const imageBuffer = Buffer.from(image.split(',')[1], 'base64');


      const response = await ollama.chat({
        model: 'llava:latest',
        messages: [
          {
            role: 'user',
            content: 'What is in this image? Simplify in one word.',
            images: [imageBuffer],
          },
        ],
      });

      if (response.message && response.message.content) {
        list.push(response.message.content);
        console.log(list);
        console.log("ho gaya")      
        return await saveWordsToDatabase();  
        console.log("ho gaya")      
      } else {
        console.error('Error processing image');
      }
    } catch (error) {
      console.error('Error handling image:', error);
    }
    
};



const handleWordRequest = async (req, res) => {
  try {
    const { word } = req.body; // Extract the word from the request body
    if (!word) {
    }

    list.push(word); // Add the word to the list
    console.log(list);
    console.log("Word successfully added to the list");

     return await saveWordsToDatabase(); // Save words to the database

  } catch (error) {
    console.error('Error in handleWordRequest:', error);
  }
};

export { handleRequest,handleWordRequest };
