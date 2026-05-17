import React, { useState, useRef, useEffect,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FlashcardContext } from '../../store/FlashcardContext';
const ObjectRecognition = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [recognizedObject, setRecognizedObject] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const { flashcards,addFlashCard } = useContext(FlashcardContext);
  
  // Start camera when component mounts
  useEffect(() => {
    startCamera();
  }, []);
  
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access the camera. Please ensure it is connected and accessible.');
    }
  };
  const fetchCurrentSet = async () => {
    try {
      const response = await axios.post('http://localhost:3000/flashcard');

       await addFlashCard(response.data.data); // Add data to context
      alert('Data fetched successfully. You can now load flashcards.');
      console.log(response.data.data)
    
      navigate('/learning/Flashdisplay'); // Navigate to flashcard display route
    } catch (error) {
      console.error('Error fetching current set:', error);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current.srcObject;
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());  // Stop each track in the stream
      videoRef.current.srcObject = null;  // Disconnect the stream from the video element
    }
  };

  const captureAndRecognize = async () => {
    setIsProcessing(true);
  
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
  
    // Resize the image to a smaller size before converting to base64
    const maxWidth = 800;  // Set a max width for resizing
    const scaleFactor = maxWidth / canvas.width;
    canvas.width = maxWidth;
    canvas.height = canvas.height * scaleFactor;
  
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
  
    const base64Image = canvas.toDataURL('image/jpeg', 0.7);  // Use JPEG format with compression
  
    // Check the size of the image
    const imageSize = (base64Image.length * 3) / 4; // Calculate size in bytes
    const imageSizeInMB = imageSize / (1024 * 1024); // Convert to MB
  
    console.log("Image size: ", imageSizeInMB, "MB");
  
    if (imageSizeInMB > 10) {
      alert("The image size exceeds 10 MB. Please capture a smaller image.");
      setIsProcessing(false);
      return;
    }
  
    try {
      const response = await axios.post('http://localhost:3000/Object', {
        image: base64Image,
      });
  
      if (response.message == 'Success') {
        console.log("Backend processed the request successfully");
      }
      stopCamera(); // Stop the camera after redirecting
    } catch (error) {
      console.error('Error during recognition:', error);
      alert('An error occurred while recognizing the object.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-5xl font-bold my-6">Object Recognition</h1>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="rounded-lg shadow-lg border-4 border-blue-500 max-w-lg mb-6"
      ></video>
      <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
      <button
        onClick={captureAndRecognize}
        disabled={isProcessing}
        className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition duration-300"
      >
        {isProcessing ? 'Please wait...' : 'Capture and Recognize'}
      </button>

      {recognizedObject && <p className="mt-4 text-xl">Recognized Object: {recognizedObject}</p>}
      
      {/* Only show the "Go To Flashcards" button when processing is complete */}
      {!isProcessing && (
        <button onClick={fetchCurrentSet} className="btn btn-secondary">
          Go To FlashCards
        </button>
      )}
    </div>
  );
};

export default ObjectRecognition;
