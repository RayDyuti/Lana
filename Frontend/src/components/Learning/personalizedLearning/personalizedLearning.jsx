import React, { useContext, useState } from 'react';
import Navbar from '../../Navbar/Navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Ensure axios is imported
import { FlashcardContext } from '../../../store/FlashcardContext';

const PersonalizedLearning = () => {
  const [inputValue, setInputValue] = useState(''); // State to capture input value
  const navigate = useNavigate();
  const { addFlashCard } = useContext(FlashcardContext); // Access context values

  const fetchCurrentSet = async () => {
    try {
      const response = await axios.post('http://localhost:3000/flashcard');

      await addFlashCard(response.data.data); // Add data to context
      alert('Data fetched successfully. You can now load flashcards.');
      console.log(response.data.data);

      navigate('/learning/Flashdisplay'); // Navigate to flashcard display route
    } catch (error) {
      console.error('Error fetching current set:', error);
    }
  };
  const ButtonClicked = async (word) => {
     try {
      console.log("ghus gya paalu ke neeche")
        const response = await axios.post('http://localhost:3000/handleWordRequest', { word: word });
        console.log(response.data)

        if (response.data) {
          console.log("Backend processed the request successfully");
           await fetchCurrentSet();
        }
      }
        catch (error) {
          console.error('Error fetching current set:', error);
        }}

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center w-full">
        <label className="form-control w-full max-w-xs">
          <div>
            <div className="label">
              <span className="label-text">Generate Card using Word</span>
            </div>
            <div className="flex">
              <input
                type="text"
                placeholder="Type here"
                className="input input-bordered w-full max-w-xs"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} // Update input value
              />
              <button
                className="btn btn-outline"
                onClick={() => ButtonClicked(inputValue)} // Pass function reference with current input
              >
                Submit
              </button>
            </div>
          </div>
        </label>
      </div>
    </div>
  );
};

export default PersonalizedLearning;
