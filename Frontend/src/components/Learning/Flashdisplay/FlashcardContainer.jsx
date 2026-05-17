import React, { useState, useEffect, useCallback } from 'react';
import Flashcard from './Flashcard';
import FlashcardIcon from './FlashcardIcon';
import Modal from './Modal';
import './App.css';

const FlashcardContainer = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState(null);


  useEffect(() => {
    if (isVisible) fetchFlashcards();
  }, [isVisible, fetchFlashcards]);

  const handleNextCard = () => {
    if (currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      setModalAction('nextSet');
      setIsModalOpen(true);
    }
  };

  const handleIconClick = () => {
    setIsVisible(true);
    setPage(1);
  };

  const handleEndSession = () => {
    setModalAction('endSession');
    setIsModalOpen(true);
  };

  const handleModalConfirm = () => {
    if (modalAction === 'nextSet') {
      setPage(prevPage => prevPage + 1);
      setCurrentCardIndex(0);
    } else if (modalAction === 'endSession') {
      setIsVisible(false);
      setFlashcards([]);
      setCurrentCardIndex(0);
      setPage(1);
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      {!isVisible ? (
        <FlashcardIcon onClick={handleIconClick} />
      ) : (
        <div>
          <Flashcard 
            {...flashcards[currentCardIndex]} 
            progress={currentCardIndex + 1} 
            totalCards={flashcards.length} 
          />
          <button className="next-button" onClick={handleNextCard}>NEXT CARD</button>
          {currentCardIndex === flashcards.length - 1 && (
            <button className="next-button" onClick={handleEndSession}>END SESSION</button>
          )}
        </div>
      )}

      {isModalOpen && (
        <Modal 
          message={modalAction === 'nextSet' ? 'Do you want to load the next 20 cards?' : 'Do you want to end the session?'}
          onClose={handleModalClose}
          onConfirm={handleModalConfirm}
        />
      )}
    </div>
  );
};

export default FlashcardContainer;
