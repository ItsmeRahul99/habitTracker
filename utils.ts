import { Habit, DayInfo } from './types';

export const getMonthDays = (year: number, month: number): DayInfo[] => {
  const date = new Date(year, month, 1);
  const days: DayInfo[] = [];
  
  while (date.getMonth() === month) {
    const d = date.getDate();
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
    
    // Calculate pseudo-week index for coloring (0-4)
    const weekIndex = Math.floor((d - 1) / 7);
    
    // Format YYYY-MM-DD manually to avoid timezone issues
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    days.push({
      dateString: dateString,
      dayOfMonth: d,
      dayOfWeek: dayOfWeek.slice(0, 3), // Mon, Tue
      weekIndex: Math.min(weekIndex, 4) // Cap at 4 (Week 5)
    });
    date.setDate(date.getDate() + 1);
  }
  return days;
};

export const INITIAL_HABITS: Habit[] = [
  { id: '1', name: 'Wake Up at Same Time', goalValue: 31, completedDays: {} },
  { id: '2', name: 'Make Your Bed', goalValue: 31, completedDays: {} },
  { id: '3', name: 'Morning Walk', goalValue: 31, completedDays: {} },
  { id: '4', name: 'Breakfast As Per Diet Plan', goalValue: 28, completedDays: {} },
  { id: '5', name: 'Read 5 Page (Book)', goalValue: 31, completedDays: {} },
  { id: '6', name: 'Review To-Do List', goalValue: 31, completedDays: {} },
  { id: '7', name: 'Drink 6-8 Water Glasses', goalValue: 31, completedDays: {} },
  { id: '8', name: 'Meditation 10 Mins', goalValue: 31, completedDays: {} },
  { id: '9', name: 'No Junk Food', goalValue: 31, completedDays: {} },
  { id: '10', name: 'Get Sunlight 5-10 Mins', goalValue: 31, completedDays: {} },
  { id: '11', name: 'Write Journal', goalValue: 31, completedDays: {} },
  { id: '12', name: 'Limit Screen Time', goalValue: 31, completedDays: {} },
  { id: '13', name: 'Daily Prayers', goalValue: 31, completedDays: {} },
  { id: '14', name: 'Clean Your Room', goalValue: 30, completedDays: {} },
  { id: '15', name: 'Prepare Tomorrow\'s Plan', goalValue: 31, completedDays: {} },
  { id: '16', name: 'Review Your Day', goalValue: 31, completedDays: {} },
  { id: '17', name: 'No Screen 1 Hour Before Bed', goalValue: 31, completedDays: {} },
  { id: '18', name: 'Sleep At Same Time', goalValue: 31, completedDays: {} },
];