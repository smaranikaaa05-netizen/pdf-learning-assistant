import React, { useState, useCallback } from 'react';
import { analyzeText } from './services/geminiService';
import { extractTextFromPdf } from './services/pdfService';
import { AnalysisResult, ModalContent, QuizQuestion, StudyPlan } from './types';
import Hero from './components/Hero';
import LoadingState from './components/LoadingState';
import ResultsDashboard from './components/ResultsDashboard';
import ResultModal from './components/ResultModal';
import QuizView from './components/QuizView';
import StudyPlanView from './components/StudyPlanView';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<'parsing' | 'analyzing' | ''>('');
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [activeModal, setActiveModal] = useState<ModalContent | null>(null);

  const handleFileChange = (file: File | null) => {
    setError(null);
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a valid PDF file.');
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        setError(`File is too large. Maximum size is ${MAX_FILE_SIZE / 1024 / 1024}MB.`);
        return;
      }
    }
    setSelectedFile(file);
  };

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile) {
      setError('Please select a PDF file to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      setLoadingStep('parsing');
      const extractedText = await extractTextFromPdf(selectedFile);

      if (!extractedText.trim()) {
        throw new Error("Could not extract any text from the PDF. The document might be image-based or empty.");
      }

      setLoadingStep('analyzing');
      const result = await analyzeText(extractedText);
      setAnalysisResult(result);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  }, [selectedFile]);

  const handleReset = useCallback(() => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setError(null);
    setActiveModal(null);
  }, []);

  const downloadAsFile = (filename: string, content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const formatQuizForDownload = (quiz: QuizQuestion[]): string => {
    return `Your Personalized Quiz\n\n${'='.repeat(30)}\n\n` + quiz.map((q, i) =>
      `Question ${i + 1}: ${q.question}\n\n` +
      `Options:\n${q.options.map(o => `- ${o}`).join('\n')}\n\n` +
      `Correct Answer: ${q.correctAnswer}\n` +
      `Explanation: ${q.explanation}\n\n` +
      `${'-'.repeat(30)}\n`
    ).join('\n');
  };
  
  const formatStudyPlanForDownload = (plan: StudyPlan): string => {
      let content = `Your 4-Week Study Plan\n\n${'='.repeat(30)}\n\n`;
      Object.entries(plan).forEach(([_, weekData], i) => {
          content += `Week ${i + 1}: ${weekData.title}\n\n`;
          content += weekData.tasks.map(t => `  - ${t}`).join('\n');
          content += `\n\n${'-'.repeat(30)}\n\n`;
      });
      return content;
  };

  const openModal = useCallback((type: 'summary' | 'quiz' | 'plan') => {
    if (!analysisResult) return;
    const baseFilename = selectedFile?.name.replace(/\.pdf$/i, '') || 'analysis';

    if (type === 'summary') {
      setActiveModal({
        title: 'Summary',
        content: <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{analysisResult.summary}</p>,
        onDownload: () => downloadAsFile(`${baseFilename}-summary.txt`, analysisResult.summary),
      });
    } else if (type === 'quiz') {
      setActiveModal({
        title: 'Quiz',
        content: <QuizView quiz={analysisResult.quiz} />,
        onDownload: () => downloadAsFile(`${baseFilename}-quiz.txt`, formatQuizForDownload(analysisResult.quiz)),
      });
    } else if (type === 'plan') {
      setActiveModal({
        title: '4-Week Study Plan',
        content: <StudyPlanView plan={analysisResult.studyPlan} />,
        onDownload: () => downloadAsFile(`${baseFilename}-study-plan.txt`, formatStudyPlanForDownload(analysisResult.studyPlan)),
      });
    }
  }, [analysisResult, selectedFile]);

  const closeModal = () => {
    setActiveModal(null);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <LoadingState step={loadingStep} />;
    }
    if (analysisResult) {
      return <ResultsDashboard onOpenModal={openModal} onReset={handleReset} />;
    }
    return <Hero selectedFile={selectedFile} onFileChange={handleFileChange} onAnalyze={handleAnalyze} error={error} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans p-4 flex flex-col items-center justify-center transition-colors duration-300">
      <div className="w-full max-w-4xl mx-auto">
        {renderContent()}
      </div>
      {activeModal && (
        <ResultModal title={activeModal.title} onClose={closeModal} onDownload={activeModal.onDownload}>
          {activeModal.content}
        </ResultModal>
      )}
    </div>
  );
};

export default App;
