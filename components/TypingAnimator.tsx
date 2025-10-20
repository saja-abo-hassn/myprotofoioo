import React, { useState, useEffect } from 'react';

interface TypingAnimatorProps {
  text: string;
  speed?: number;
}

const TypingAnimator: React.FC<TypingAnimatorProps> = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        // Use substring to avoid potential race conditions with the state updater
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsComplete(true);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [text, speed]);

  return (
    <>
      {displayedText}
      {!isComplete && <span className="typing-cursor"></span>}
    </>
  );
};

export default TypingAnimator;