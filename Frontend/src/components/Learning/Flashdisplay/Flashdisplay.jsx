import React, { useState, useContext } from "react";
import { FlashcardContext } from "../../../store/FlashcardContext";
import { useNavigate } from "react-router-dom";
// import ProgressBar from "./Progress/Progress.jsx";
// const FlashCard = () => {
  // const [currentCardIndex, setCurrentCardIndex] = useState(0);
  // const { flashcards } = useContext(FlashcardContext);

  // console.log("Hum flash card m h");
  // const data = [...flashcards[0]];
  // console.log(data);

//   const handlePrev = () => {
//     setCurrentCardIndex((prev) =>
//       prev === 0 ? data.length - 1 : prev - 1
//     );
//   };

//   const handleNext = () => {
//     setCurrentCardIndex((prev) =>
//       prev === data.length - 1 ? 0 : prev + 1
//     );
//   };

//   const currentCard = data[currentCardIndex];

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
//       <ProgressBar/>
//       <div className="bg-gray-900 p-6 rounded-lg shadow-lg h-96 w-96 text-center">
//         <h1 className="text-4xl font-bold my-4 mb-4">{currentCard.word}</h1>
//         <div className="flex flex-col items-start text-left space-y-4 px-4">
//           <p className="text-lg">
//             <span className="font-semibold">Meaning:</span> {currentCard.meaning}
//           </p>
//           <p className="text-lg">
//             <span className="font-semibold">Pronunciation:</span>{" "}
//             {currentCard.pronunciation}
//           </p>
//           <p className="text-lg">
//             <span className="font-semibold">Usage:</span> {currentCard.usage}
//           </p>
//           <p className="text-lg">
//             <span className="font-semibold">Derived From:</span>{" "}
//             {currentCard.derivedFrom}
//           </p>
//         </div>
//       </div>
//       <div className="flex space-x-4 mt-6">
//         <button
//           onClick={handlePrev}
//           className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded transition"
//         >
//           Prev
//         </button>
//         <button
//           onClick={handleNext}
//           className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded transition"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FlashCard;
const Flashdisplay = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const { flashcards,addFlashCard } = useContext(FlashcardContext);
  const navigate = useNavigate();

  console.log("Hum flash card m h");
  console.log(flashcards[0])
  const data = Array.isArray(flashcards[0]) ? [...flashcards[0]] : [];
  const currentCard = data[currentCardIndex];
  const handlePrev = () => {
    setCurrentCardIndex((prev) =>
      prev === 0 ? data.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentCardIndex((prev) =>
      prev === data.length - 1 ? 0 : prev + 1
    );
    if(currentCardIndex == data.length - 1 ){
      alert("Flash Card Ended !!!")
      navigate('/Home')
    }
  };

  return (
     <div>
      {data.length!=0 ? <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-800 via-gray-900 to-black text-white">
      {/* Progress Bar */}
      <div className="w-3/4 h-2 bg-gray-700 rounded-full mb-8">
        <div
          className="h-2 bg-green-500 rounded-full transition-all"
          style={{ width: `${((currentCardIndex + 1) / data.length) * 100}%` }}
        ></div>
      </div>

      {/* Card */}
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-96 text-center">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">
          {currentCard.word}
        </h1>
        <div className="text-left">
          <p className="mb-4">
            <span className="font-bold text-teal-300">Meaning:</span>{" "}
            {currentCard.meaning}
          </p>
          <p className="mb-4">
            <span className="font-bold text-teal-300">Pronunciation:</span>{" "}
            {currentCard.pronunciation}
          </p>
          <p className="mb-4">
            <span className="font-bold text-teal-300">Usage:</span>{" "}
            {currentCard.usage}
          </p>
          <p>
            <span className="font-bold text-teal-300">Derived From:</span>{" "}
            {currentCard.derivedFrom}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex space-x-6 mt-8">
        { (currentCardIndex > 0) ? <button
          onClick={handlePrev}
          className="px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg shadow-md transition transform hover:scale-105"
        >
          Prev
        </button> : ''}
        <button
          onClick={handleNext}
          className="px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg shadow-md transition transform hover:scale-105"
        >
          Next
        </button>
      </div>
    </div> : <div style={styles.container}>
      <h1 style={styles.text}>No data is available</h1>
    </div>} 
     
    </div>
  );
};
const styles = {
  container: {
    backgroundColor: 'black',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  text: {
    color: 'white',
    fontSize: '24px',
    fontFamily: 'Arial, sans-serif',
  },
};
export default Flashdisplay;
