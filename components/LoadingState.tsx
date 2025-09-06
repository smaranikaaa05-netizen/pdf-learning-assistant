import React, { useState, useEffect } from 'react';

const parsingMessages = [
  "Reading PDF structure...",
  "Extracting text from pages...",
  "Assembling document content...",
];

const analyzingMessages = [
  "Warming up the AI brain...",
  "Analyzing document structure...",
  "Identifying key concepts and themes...",
  "Crafting your summary...",
  "Building your personalized quiz...",
  "Designing your 4-week study plan...",
  "Almost there, just polishing the results!",
];

interface LoadingStateProps {
    step: 'parsing' | 'analyzing' | '';
}

const LoadingState: React.FC<LoadingStateProps> = ({ step }) => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const messages = step === 'parsing' ? parsingMessages : analyzingMessages;
    let index = 0;
    setMessage(messages[index]);
    
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setMessage(messages[index]);
    }, 2500);

    return () => clearInterval(interval);
  }, [step]);

  const title = step === 'parsing' ? "Processing Your PDF" : "Analyzing Content";

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-2xl shadow-lg h-96">
      <div className="w-16 h-16 border-4 border-t-indigo-500 border-slate-200 dark:border-slate-600 rounded-full animate-spin"></div>
      <h2 className="mt-6 text-2xl font-semibold text-slate-800 dark:text-slate-200">{title}</h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400 transition-opacity duration-500 min-h-[24px]">
        {message}
      </p>
    </div>
  );
};

export default LoadingState;
