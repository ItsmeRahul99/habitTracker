import React, { useState, useMemo } from 'react';
import { getMonthDays, INITIAL_HABITS } from './utils';
import { Habit } from './types';
import TopStats from './components/TopStats';
import TopHabitsList from './components/WeeklyOverview';
import HabitTable from './components/HabitTable';

const App: React.FC = () => {
  // Application State
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(4); // 0-indexed, 4 is May
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);

  // Derived State
  const days = useMemo(() => getMonthDays(year, month), [year, month]);

  // Handlers
  const toggleHabit = (habitId: string, dateString: string) => {
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id !== habitId) return habit;
        
        // Create a new map to enforce immutability
        const newCompletedDays = { ...habit.completedDays };
        
        // Toggle the status for the specific date
        if (newCompletedDays[dateString]) {
            delete newCompletedDays[dateString]; // or set to false
        } else {
            newCompletedDays[dateString] = true;
        }

        return {
          ...habit,
          completedDays: newCompletedDays
        };
      })
    );
  };

  const addHabit = (name: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: name,
      goalValue: 31, 
      completedDays: {}
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const editHabit = (id: string, newName: string) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, name: newName } : h));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans text-gray-800">
      <div className="max-w-[1500px] mx-auto space-y-6">
        
        {/* Top Section: Charts & Stats & Controls */}
        <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-9">
                <TopStats 
                  habits={habits} 
                  days={days} 
                  year={year}
                  month={month}
                  setYear={setYear}
                  setMonth={setMonth}
                />
            </div>
            <div className="col-span-12 lg:col-span-3">
                 <TopHabitsList habits={habits} days={days} />
            </div>
        </div>

        {/* Main Data Table with Integrated Graph */}
        <HabitTable 
            habits={habits} 
            days={days} 
            toggleHabit={toggleHabit} 
            onAddHabit={addHabit}
            onEditHabit={editHabit}
        />
        
        <div className="text-center text-gray-400 text-xs py-4">
            Habit Tracker Dashboard • {year}
        </div>
      </div>
    </div>
  );
};

export default App;