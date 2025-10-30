import React, { useState, useEffect } from 'react';

interface XoloDialogProps {
  message: string;
  isVisible: boolean;
  onComplete?: () => void;
  duration?: number;
}

export const XoloDialog: React.FC<XoloDialogProps> = ({ 
  message, 
  isVisible, 
  onComplete, 
  duration = 4000 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isVisible && message) {
      setIsTyping(true);
      setDisplayedText('');
      
      // Typewriter effect
      let currentIndex = 0;
      const typeInterval = setInterval(() => {
        if (currentIndex < message.length) {
          setDisplayedText(message.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setIsTyping(false);
          
          // Auto-hide after duration
          setTimeout(() => {
            onComplete?.();
          }, duration - (message.length * 50)); // Adjust for typing time
        }
      }, 50);

      return () => clearInterval(typeInterval);
    }
  }, [message, isVisible, duration, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-4 md:right-auto md:max-w-md z-50">
      <div className="xolo-dialog animate-fade-in">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-cempasuchil to-orange-600 rounded-full flex items-center justify-center text-2xl">
              🐕
            </div>
          </div>
          <div className="flex-1">
            <p className="text-bone-white font-xolo leading-relaxed">
              {displayedText}
              {isTyping && <span className="animate-pulse">|</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};