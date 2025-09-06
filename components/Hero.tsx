import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon, PdfIcon, CloseIcon } from './icons';

interface HeroProps {
  selectedFile: File | null;
  onFileChange: (file: File | null) => void;
  onAnalyze: () => void;
  error: string | null;
}

const Hero: React.FC<HeroProps> = ({ selectedFile, onFileChange, onAnalyze, error }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      onFileChange(files[0]);
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  }, [handleFileSelect]);

  return (
    <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3">
        PDF Learning Assistant
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
        Upload your PDF, and let AI create a summary, a quiz, and a 4-week study plan to accelerate your learning.
      </p>
      <div className="w-full max-w-lg mx-auto">
        {!selectedFile ? (
          <div
            onDragEnter={onDragEnter}
            onDragLeave={onDragLeave}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            className={`relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              isDragging ? 'border-indigo-500 bg-indigo-50 dark:bg-slate-700' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <UploadIcon />
              <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">PDF only (MAX. 50MB)</p>
            </div>
            <input
              ref={inputRef}
              id="file-upload"
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={(e) => handleFileSelect(e.target.files)}
            />
          </div>
        ) : (
          <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <PdfIcon />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{selectedFile.name}</span>
            </div>
            <button onClick={() => onFileChange(null)} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
              <CloseIcon />
            </button>
          </div>
        )}
        <button
          onClick={onAnalyze}
          disabled={!selectedFile}
          className="mt-6 w-full md:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
        >
          Analyze PDF
        </button>
        {error && <p className="mt-4 text-red-500 dark:text-red-400">{error}</p>}
      </div>
    </div>
  );
};

export default Hero;
