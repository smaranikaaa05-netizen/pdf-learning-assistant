import React from 'react';
import { StudyPlan, StudyPlanWeek } from '../types';

const WeekSection: React.FC<{ week: number; data: StudyPlanWeek }> = ({ week, data }) => (
  <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
    <h4 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Week {week}: {data.title}</h4>
    <ul className="space-y-2 list-disc list-inside text-slate-700 dark:text-slate-300">
      {data.tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  </div>
);

const StudyPlanView: React.FC<{ plan: StudyPlan }> = ({ plan }) => {
  return (
    <div className="space-y-4">
      <WeekSection week={1} data={plan.week1} />
      <WeekSection week={2} data={plan.week2} />
      <WeekSection week={3} data={plan.week3} />
      <WeekSection week={4} data={plan.week4} />
    </div>
  );
};

export default StudyPlanView;
