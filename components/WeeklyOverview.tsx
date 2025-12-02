import React from 'react';
import { Habit, DayInfo } from '../types';

interface TopHabitsListProps {
  habits: Habit[];
  days: DayInfo[];
}

const TopHabitsList: React.FC<TopHabitsListProps> = ({ habits, days }) => {
  return (
    <div className="border-2 border-black bg-green-100 flex flex-col shadow-sm h-64">
        <div className="h-10 flex items-center justify-center font-bold text-sm border-b border-black bg-green-300">
            TOP 10 DAILY HABITS
        </div>
        <div className="flex-1 p-4 overflow-y-auto bg-green-50 custom-scrollbar">
            {habits
                .map(h => {
                    // Count completions for the currently displayed days
                    const count = days.filter(d => h.completedDays[d.dateString]).length;
                    return { ...h, count };
                })
                .sort((a, b) => b.count - a.count)
                .slice(0, 10)
                .map((h, idx) => (
                    <div key={h.id} className="flex text-[10px] mb-3 font-bold text-gray-800 border-b border-green-200 pb-1">
                        <span className="w-6 text-gray-600 font-mono">{idx + 1}</span>
                        <span className="flex-1 truncate">{h.name}</span>
                        <span className="ml-2 bg-white px-1 rounded border border-green-200 text-green-700">
                            {days.length > 0 ? Math.round((h.count / days.length) * 100) : 0}%
                        </span>
                    </div>
                ))
            }
        </div>
    </div>
  );
};

export default TopHabitsList;