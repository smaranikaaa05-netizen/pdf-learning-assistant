import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizViewProps {
  quiz: QuizQuestion[];
}

const QuizItem: React.FC<{ item: QuizQuestion; index: number }> = ({ item, index }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setShowAnswer(true);
  };
  
  const getOptionClasses = (option: string) => {
    if (!showAnswer) {
      return "bg-slate-100 dark:bg-slate-700 hover:bg-indigo-100 dark:hover:bg-slate-600";
    }
    if (option === item.correctAnswer) {
      return "bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 ring-2 ring-green-500";
    }
    if (option === selectedOption && option !== item.correctAnswer) {
      return "bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300";
    }
    return "bg-slate-100 dark:bg-slate-700 opacity-70";
  };


  return (
    <div className="mb-6 p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
      <h4 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-4">{index + 1}. {item.question}</h4>
      <div className="space-y-2">
        {item.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleOptionSelect(option)}
            disabled={showAnswer}
            className={`w-full text-left p-3 rounded-md transition-all duration-300 ${getOptionClasses(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {showAnswer && (
        <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-md text-sm">
          <p className="font-bold text-indigo-800 dark:text-indigo-300">Explanation:</p>
          <p className="text-indigo-700 dark:text-indigo-400">{item.explanation}</p>
        </div>
      )}
    </div>
  );
};

const QuizView: React.FC<QuizViewProps> = ({ quiz }) => {
  return (
    <div>
      {quiz.map((item, index) => (
        <QuizItem key={index} item={item} index={index} />
      ))}
    </div>
  );
};

export default QuizView;
