// FIX: Import React to resolve 'Cannot find namespace React' error.
import React from 'react';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StudyPlanWeek {
  title: string;
  tasks: string[];
}

export interface StudyPlan {
  week1: StudyPlanWeek;
  week2: StudyPlanWeek;
  week3: StudyPlanWeek;
  week4: StudyPlanWeek;
}

export interface AnalysisResult {
  summary: string;
  quiz: QuizQuestion[];
  studyPlan: StudyPlan;
}

export interface ModalContent {
    title: string;
    content: React.ReactNode;
    onDownload?: () => void;
}