export interface Habit {
  id: string;
  name: string;
  goalValue: number;
  // Changed from boolean[] to a map of date strings to booleans
  // Key format: 'YYYY-MM-DD'
  completedDays: { [date: string]: boolean };
}

export interface DayInfo {
  dateString: string; // 'YYYY-MM-DD'
  dayOfMonth: number;
  dayOfWeek: string; // "Mon", "Tue", etc.
  weekIndex: number; // 0-4 for the 5 weeks
}

export const WEEK_COLORS = [
  'bg-red-100',    // Week 1
  'bg-purple-100', // Week 2
  'bg-green-100',  // Week 3
  'bg-blue-100',   // Week 4
  'bg-orange-100'  // Week 5
];

export const WEEK_HEADER_COLORS = [
  'bg-red-200',    // Week 1
  'bg-purple-200', // Week 2
  'bg-green-200',  // Week 3
  'bg-blue-200',   // Week 4
  'bg-orange-200'  // Week 5
];