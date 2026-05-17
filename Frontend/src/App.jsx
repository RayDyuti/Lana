import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SignIn from './components/SignIn/signin.jsx';
import SignUp from './components/Signup/Signup.jsx';
import Home from './components/Home/Home.jsx';
// import User from './components/User/User';
// import Quiz from './components/Quiz/Quiz';
import ObjectRecognition from './components/ObjectRecognition/ObjectRecognition.jsx';
import Learning from './components/Learning/Learning.jsx';
import PersonalizedLearning from './components/Learning/personalizedLearning/personalizedLearning.jsx';
import Flashdisplay from './components/Learning/Flashdisplay/Flashdisplay.jsx';
import SomeComponent from './components/someComponent.jsx';
import { FlashcardContext } from './store/FlashcardContext.jsx';

function App() {
  const [flashcards, setFlashcards] = useState([]);

  const addFlashCard = (obj) => {
    console.log("COTEXT ME AA GAYA ")
    setFlashcards([obj]); // Correct state update
  };

  return (
    <FlashcardContext.Provider value={{ flashcards, addFlashCard }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SomeComponent />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          {/* <Route path="/user" element={<User />} />
          <Route path="/quiz" element={<Quiz />} /> */}
          <Route path="/ObjectRecognition" element={<ObjectRecognition />} />

          <Route path="/learning" element={<Learning />} />
          
          <Route path="/learning/personalizedLearning" element={<PersonalizedLearning />} />
          <Route path="/learning/Flashdisplay" element={<Flashdisplay />} />
        </Routes>
      </BrowserRouter>
    </FlashcardContext.Provider>
  );
}

export default App;
