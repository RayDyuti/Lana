import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlashcardPage.css'; // Import the CSS file for styling

const FlashcardPage = () => {
    const navigate = useNavigate();

    const handleCameraClick = () => {
        navigate('/ObjectRecognition'); // Navigate to the object detection page
    };

    const handlePersonalizeClick = () => {
        navigate('/Learning/personalizedLearning'); // Navigate to the personalized quiz page
    };

    return (
        <div className="flashcardPage-container">
            <h1>Dynamic Flashcard Feature</h1>
            <p>This flashcard application allows you to create personalized flashcards based on your input.</p>
            <div className="button-container">
              <div className="about-camera">
                <button className="camera-button" onClick={handleCameraClick}>
                    📷
                </button>
                <p className="text-camera">
                Welcome to the Object Detection feature of our flashcard application! 
                This innovative tool leverages advanced machine learning algorithms to identify 
                and recognize objects in real-time. Simply point your device's camera at any object, 
                and our system will analyze the visual data to generate a flashcard that includes 
                the name and relevant information about the detected object.
                </p>
              </div>

              <div className="about-personalize">
                <button className="personalize-button" onClick={handlePersonalizeClick}>
                    Personalize & Learn
                </button>
                <p className="text-personalize">
                Whether you're learning about animals, plants, or everyday items, 
                our Object Detection feature makes learning interactive and engaging. 
                You can use this feature to enhance your understanding of the world around you 
                and create personalized flashcards that cater to your learning needs.
                </p>
              </div>
                
                
            </div>
        </div>
    );
};

export default FlashcardPage;
