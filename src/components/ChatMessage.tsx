import React from 'react';
interface ChatMessageProps {
  text: string;
  sender: 'bot' | 'user';
}

const ChatMessage: React.FC<ChatMessageProps> = ({ text, sender }) => {
  const isUser = sender === 'user';

  
  const alignment = isUser ? 'justify-end' : 'justify-start';

  
  const messageClasses = `max-w-xs md:max-w-md p-3 rounded-lg shadow-sm ${
    isUser
      ? 'bg-white text-gray-800' 
      : 'bg-blue-500 text-white'
  }`;

  return (
    <div className={`flex w-full ${alignment} mb-4`}>
      <div className={messageClasses}>
        <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;