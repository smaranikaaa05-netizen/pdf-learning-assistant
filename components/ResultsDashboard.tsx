import React from 'react';
import { SummaryIcon, QuizIcon, PlanIcon } from './icons';

interface ResultsDashboardProps {
  onOpenModal: (type: 'summary' | 'quiz' | 'plan') => void;
  onReset: () => void;
}

const ResultCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void }> = ({ title, description, icon, onClick }) => (
  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform transform hover:-translate-y-2">
    <div className="mb-4 text-indigo-500">{icon}</div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">{description}</p>
    <button
      onClick={onClick}
      className="mt-auto w-full px-4 py-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-semibold rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900 transition-colors"
    >
      View
    </button>
  </div>
);

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ onOpenModal, onReset }) => {
  return (
    <div className="text-center p-4 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">Analysis Complete!</h2>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
        Your learning tools are ready. Choose an option below to get started.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <ResultCard 
            title="Summary" 
            description="A concise overview of the key points from your document." 
            icon={<SummaryIcon />} 
            onClick={() => onOpenModal('summary')}
        />
        <ResultCard 
            title="Quiz" 
            description="Test your knowledge with custom-generated multiple-choice questions." 
            icon={<QuizIcon />} 
            onClick={() => onOpenModal('quiz')}
        />
        <ResultCard 
            title="Study Plan" 
            description="A structured 4-week plan to help you master the material effectively." 
            icon={<PlanIcon />}
            onClick={() => onOpenModal('plan')}
        />
      </div>
      <button
        onClick={onReset}
        className="px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
      >
        Analyze Another Document
      </button>
    </div>
  );
};

export default ResultsDashboard;
