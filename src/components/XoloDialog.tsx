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
    <div className="fixed bottom-6 left-6 z-50 max-w-lg">
      <div className="xolo-modern-chat animate-fade-in">
        {/* Xolo avatar */}
        <div className="xolo-avatar-container">
          <div className="xolo-avatar-circle">
            <span className="xolo-emoji">🐕</span>
          </div>
          <div className="xolo-online-indicator"></div>
        </div>
        
        {/* Modern chat bubble */}
        <div className="xolo-chat-bubble">
          <div className="chat-bubble-header">
            <span className="xolo-name">🐕 El xolo te saluda:</span>
          </div>
          <div className="chat-bubble-message">
            <p className="message-text">
              "{displayedText}"
              {isTyping && <span className="typing-cursor">|</span>}
            </p>
            <div className="message-signature">
              — Tu guía espiritual, Xolo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};