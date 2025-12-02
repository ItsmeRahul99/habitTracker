import React, { useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Habit, DayInfo } from '../types';

interface TopStatsProps {
  habits: Habit[];
  days: DayInfo[];
  year: number;
  month: number;
  setYear: (y: number) => void;
  setMonth: (m: number) => void;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const TopStats: React.FC<TopStatsProps> = ({ habits, days, year, month, setYear, setMonth }) => {
  
  // Handle Navigation
  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const handlePrevYear = () => setYear(year - 1);
  const handleNextYear = () => setYear(year + 1);

  // Prepare Line Chart Data (Daily completion percentage for the current month)
  const dailyData = useMemo(() => {
    return days.map(day => {
      const completedCount = habits.filter(h => h.completedDays[day.dateString]).length;
      const percentage = habits.length > 0 ? (completedCount / habits.length) * 100 : 0;
      return {
        day: day.dayOfMonth,
        percentage: percentage
      };
    });
  }, [habits, days]);

  // Prepare Pie Chart Data (Total Month Progress)
  const pieData = useMemo(() => {
    let totalChecks = 0;
    const totalPossible = habits.length * days.length;
    
    habits.forEach(h => {
      days.forEach(day => {
        if (h.completedDays[day.dateString]) {
          totalChecks++;
        }
      });
    });

    const completedPct = totalPossible > 0 ? (totalChecks / totalPossible) * 100 : 0;
    const leftPct = 100 - completedPct;

    return [
      { name: 'Completed', value: completedPct, color: '#fca5a5' },
      { name: 'Left', value: leftPct, color: '#ffedd5' } 
    ];
  }, [habits, days]);

  const overallPercentage = pieData[0].value.toFixed(1);

  return (
    <div className="grid grid-cols-12 gap-4 h-64 mb-6">
      {/* Left Column: Title & Settings */}
      <div className="col-span-2 flex flex-col gap-4">
        {/* Title Block */}
        <div className="border-2 border-black flex flex-col h-24">
            <div className="bg-green-300 flex-1 flex items-center justify-center border-b border-black">
                <h1 className="text-xl font-black uppercase tracking-wider text-center leading-none">HABIT TRACKER</h1>
            </div>
            <div className="bg-gray-200 h-8 flex items-center justify-center font-bold text-sm">
                - {MONTH_NAMES[month]} -
            </div>
        </div>

        {/* Calendar Settings */}
        <div className="border-2 border-black bg-green-200 flex-1 flex flex-col p-2">
          <div className="text-xs font-bold border-b border-black mb-2 pb-1">CALENDAR SETTINGS</div>
          
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold">YEARS</span>
            <div className="flex items-center gap-1">
                <button onClick={handlePrevYear} className="p-0.5 hover:bg-green-300 rounded"><ChevronLeft size={12}/></button>
                <div className="bg-white border border-gray-500 px-2 py-0.5 text-xs font-bold w-12 text-center">{year}</div>
                <button onClick={handleNextYear} className="p-0.5 hover:bg-green-300 rounded"><ChevronRight size={12}/></button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold">MONTHS</span>
             <div className="flex items-center gap-1">
                <button onClick={handlePrevMonth} className="p-0.5 hover:bg-green-300 rounded"><ChevronLeft size={12}/></button>
                <div className="bg-gray-100 border border-gray-500 px-1 py-0.5 text-xs font-bold w-16 text-center shadow-inner truncate">
                    {MONTH_NAMES[month]}
                </div>
                <button onClick={handleNextMonth} className="p-0.5 hover:bg-green-300 rounded"><ChevronRight size={12}/></button>
            </div>
          </div>
        </div>
      </div>

      {/* Middle: Line Chart */}
      <div className="col-span-7 border border-gray-400 bg-white p-2 shadow-sm">
         <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{fontSize: 10}} interval={2} />
            <YAxis tickLine={false} axisLine={false} tick={{fontSize: 10}} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
            <Tooltip 
                contentStyle={{ fontSize: '12px', padding: '4px', borderRadius: '4px' }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, 'Completed']}
            />
            <Area type="monotone" dataKey="percentage" stroke="#86efac" fill="#dcfce7" strokeWidth={3} dot={{r: 2, fill: '#22c55e'}} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Right: Overview Pie */}
      <div className="col-span-3 border border-gray-400 bg-white relative flex flex-col">
        <div className="w-full text-center text-xs font-bold bg-green-200 py-2 border-b border-gray-300">OVERVIEW DAILY PROGRESS</div>
        
        <div className="flex-1 relative">
            <div className="absolute top-2 right-2 text-[10px] text-right z-10">
                <div className="font-bold text-gray-700">COMPLETED</div>
                <div className="text-gray-900 font-mono">{overallPercentage}%</div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                stroke="none"
                >
                <Cell fill="#bef264" /> {/* Lime-300/400 */}
                <Cell fill="#f3f4f6" /> {/* Gray-100 */}
                </Pie>
            </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute bottom-2 left-2 text-[10px] z-10">
                <div className="font-bold text-gray-600">LEFT</div>
                <div className="text-gray-400 font-mono">{(100 - parseFloat(overallPercentage)).toFixed(1)}%</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopStats;