import React, { useRef, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

const MessageBox: React.FC = () => {
  const messages = useGameStore(state => state.messages);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages]);

  return (
    <div className="absolute bottom-4 left-4 right-4 h-40 bg-black bg-opacity-70 border border-gray-500 p-4 rounded-lg text-white font-mono overflow-y-auto">
      {messages.map((msg, index) => (
        <p key={index} className="text-white mb-1">&gt; {msg}</p>
      ))}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default MessageBox;