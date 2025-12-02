import React, { useState } from 'react';
import { Check, Plus, Edit2, Save, X } from 'lucide-react';
import { Habit, DayInfo, WEEK_COLORS, WEEK_HEADER_COLORS } from '../types';

interface HabitTableProps {
  habits: Habit[];
  days: DayInfo[];
  toggleHabit: (habitId: string, dateString: string) => void;
  onAddHabit: (name: string) => void;
  onEditHabit: (id: string, newName: string) => void;
}

const HabitTable: React.FC<HabitTableProps> = ({ habits, days, toggleHabit, onAddHabit, onEditHabit }) => {
  const [newHabitName, setNewHabitName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const weeks = [0, 1, 2, 3, 4];

  // Dynamic grid style to match exactly the number of days in the month
  // 250px (Name) + 50px (Goal) + N days + 50px (Completed) + 50px (Left) + 60px (Percent)
  const gridStyle = {
    gridTemplateColumns: `250px 50px repeat(${days.length}, minmax(30px, 1fr)) 50px 50px 60px`
  };

  // Calculate Daily Totals for the header graph
  const dailyTotals = days.map(day => {
    const completed = habits.filter(h => h.completedDays[day.dateString]).length;
    const goal = habits.length;
    return { completed, goal };
  });

  // Calculate Weekly Totals for the overlay
  const weekStats = weeks.map(wIndex => {
    const weekDays = days.filter(d => d.weekIndex === wIndex);
    const dayCount = weekDays.length;
    if (dayCount === 0) return null; // Handle months with fewer weeks

    const totalPossible = habits.length * dayCount;
    let totalChecks = 0;
    habits.forEach(h => {
        weekDays.forEach(day => {
            if (h.completedDays[day.dateString]) totalChecks++;
        });
    });

    return {
        completed: totalChecks,
        goal: totalPossible,
        left: totalPossible - totalChecks,
        pct: totalPossible > 0 ? (totalChecks / totalPossible) * 100 : 0,
        count: dayCount
    };
  });

  const handleAddClick = () => {
    if (newHabitName.trim()) {
      onAddHabit(newHabitName.trim());
      setNewHabitName('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddClick();
    }
  };

  const startEditing = (habit: Habit) => {
    setEditingId(habit.id);
    setEditName(habit.name);
  };

  const saveEdit = () => {
    if (editingId && editName.trim()) {
      onEditHabit(editingId, editName.trim());
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Add New Habit Section */}
      <div className="flex items-center gap-2 bg-white p-2 border-2 border-black shadow-sm max-w-md">
        <span className="text-xs font-bold uppercase text-gray-700 whitespace-nowrap px-2">Add New Habit:</span>
        <input 
          type="text" 
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., Read 10 pages..."
          className="flex-1 text-sm border-b-2 border-gray-300 focus:border-green-500 outline-none px-2 py-1 bg-gray-50 transition-colors"
        />
        <button 
          onClick={handleAddClick}
          className="bg-green-500 hover:bg-green-600 text-white p-1.5 rounded-sm shadow-sm transition-colors flex items-center justify-center"
          title="Add Habit"
        >
          <Plus size={16} strokeWidth={3} />
        </button>
      </div>

      <div className="border-2 border-black overflow-x-auto shadow-md bg-white">
        <div className="min-w-max">
          
          {/* === SECTION 1: WEEKLY PROGRESS CHART (Header) === */}
          <div className="grid border-b border-black" style={gridStyle}>
              {/* Left Header Blocks */}
              <div className="bg-gray-200 border-r border-black flex flex-col justify-between">
                   <div className="h-8 flex items-center justify-center font-bold text-xs bg-gray-300 border-b border-gray-400">WEEKLY PROGRESS BY GRAPH</div>
                   <div className="flex-1 flex flex-col justify-end">
                      <div className="h-6 border-t border-gray-300 text-[10px] font-bold pl-2 flex items-center">COMPLETED</div>
                      <div className="h-6 border-t border-gray-300 text-[10px] font-bold pl-2 flex items-center">GOAL</div>
                      <div className="h-6 border-t border-gray-300 text-[10px] font-bold pl-2 flex items-center">LEFT</div>
                      <div className="h-10 border-t border-gray-400 text-[10px] font-bold pl-2 bg-gray-300 flex items-center">WEEKLY PROGRESS</div>
                   </div>
              </div>
              {/* Empty Goal Column */}
              <div className="bg-gray-200 border-r border-black"></div>

              {/* The Graph Bars (aligned with days) */}
              {days.map((day, i) => {
                  const total = dailyTotals[i];
                  const heightPct = total.goal > 0 ? (total.completed / total.goal) * 100 : 0;
                  const barColors = ['bg-red-300', 'bg-purple-300', 'bg-green-300', 'bg-blue-300', 'bg-orange-300'];
                  const barColor = barColors[day.weekIndex];

                  return (
                      <div key={`graph-${i}`} className="flex flex-col border-r border-gray-200 bg-white relative">
                          {/* Bar area */}
                          <div className="flex-1 flex items-end justify-center pb-1 h-32">
                               <div className={`w-4/5 ${barColor} opacity-90 transition-all duration-300`} style={{ height: `${heightPct}%` }}></div>
                          </div>
                          {/* Stats Rows */}
                          <div className="h-6 border-t border-gray-200 text-[9px] flex items-center justify-center font-bold text-gray-700">{total.completed}</div>
                          <div className="h-6 border-t border-gray-200 text-[9px] flex items-center justify-center font-bold text-gray-700">{total.goal}</div>
                          <div className="h-6 border-t border-gray-200 text-[9px] flex items-center justify-center font-bold text-gray-700">{total.goal - total.completed}</div>
                          
                          {/* Bottom Spacer/Overlay placeholder */}
                          <div className="h-10 border-t border-gray-400 bg-gray-50"></div>
                      </div>
                  );
              })}

              {/* Summary Columns Empty Space for Graph */}
              <div className="col-span-3 bg-gray-50 border-l border-black"></div>
          </div>

          {/* Weekly Stats Overlay */}
           <div className="relative h-0" style={{ top: '-40px' }}>
              <div className="grid pointer-events-none" style={gridStyle}>
                  <div className="col-span-2"></div>
                  {weeks.map((w, idx) => {
                      const stats = weekStats[idx];
                      if (!stats) return null; // Skip empty weeks

                      const count = days.filter(d => d.weekIndex === w).length;
                      const bgColors = ['bg-red-100', 'bg-purple-100', 'bg-green-100', 'bg-blue-100', 'bg-orange-100'];
                      const textColors = ['text-red-900', 'text-purple-900', 'text-green-900', 'text-blue-900', 'text-orange-900'];
                      
                      return (
                          <div key={`stats-${w}`} 
                               className={`h-10 ${bgColors[idx]} ${textColors[idx]} opacity-90 border-r border-gray-300 flex flex-col items-center justify-center text-[9px] font-bold leading-none`}
                               style={{ gridColumn: `span ${count}` }}
                          >
                              <span>{stats.completed}/{stats.goal}</span>
                              <span>{stats.pct.toFixed(1)}%</span>
                          </div>
                      );
                  })}
              </div>
           </div>


          {/* === SECTION 2: TABLE HEADERS === */}
          <div className="grid border-b border-black mt-0" style={gridStyle}>
             {/* Top Header Row */}
             <div className="bg-green-300 font-bold text-sm p-2 flex items-center border-r border-black h-8">
                <span className="flex-1 pl-2">DAILY HABITS</span>
             </div>
             <div className="bg-green-300 font-bold text-sm flex items-center justify-center border-r border-black h-8">
                GOALS
             </div>
             {/* Week Labels */}
             {weeks.map((w, idx) => {
                const count = days.filter(d => d.weekIndex === w).length;
                if (count === 0) return null; // Skip empty weeks
                return (
                    <div key={`wk-lbl-${w}`} className={`${WEEK_HEADER_COLORS[idx]} font-bold text-[10px] flex items-center justify-center border-r border-gray-400 h-8 uppercase`} style={{ gridColumn: `span ${count}` }}>
                        WEEK {w + 1}
                    </div>
                );
             })}
             <div className="bg-green-300 font-bold text-[10px] flex items-center justify-center border-l border-black h-8 col-span-3">
                PROGRESS
             </div>

             {/* Sub Header Row (Days) - INCREASED HEIGHT to fit rotated text */}
             <div className="bg-green-50 flex font-bold text-xs border-r border-black h-32 border-t border-black">
                   <div className="w-8 flex items-center justify-center border-r border-gray-300 bg-green-100">#</div>
                   <div className="flex-1 flex items-center pl-4 text-gray-700">HABIT NAME</div>
             </div>
             <div className="bg-green-50 font-bold text-xs flex items-center justify-center border-r border-black text-gray-700 h-32 border-t border-black">Target</div>
             {days.map((day, i) => (
                  <div key={`day-hdr-${i}`} className={`flex flex-col justify-end items-center text-[10px] border-r border-gray-300 bg-white h-32 border-t border-black pb-2 ${i === days.length - 1 ? 'border-r-black' : ''}`}>
                      <span className="font-bold text-gray-500 uppercase text-[9px] mb-1">{day.dayOfWeek}</span>
                      <span className="font-bold text-sm">{day.dayOfMonth}</span>
                  </div>
              ))}
              {/* Vertical Stats Headers - Improved vertical text styling */}
              <div className="bg-green-200 text-[10px] tracking-wide font-bold flex items-center justify-center border-r border-white border-l border-black h-32 border-t border-black">
                <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="whitespace-nowrap">COMPLETED</span>
              </div>
              <div className="bg-green-200 text-[10px] tracking-wide font-bold flex items-center justify-center border-r border-white h-32 border-t border-black">
                <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="whitespace-nowrap">LEFT</span>
              </div>
              <div className="bg-green-200 text-[10px] tracking-wide font-bold flex items-center justify-center h-32 border-t border-black">
                <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="whitespace-nowrap">PERCENT</span>
              </div>
          </div>

          {/* === SECTION 3: TABLE ROWS === */}
          {habits.map((habit, index) => {
              // Calculate completion for THIS month/set of days
              const completedCount = days.filter(d => habit.completedDays[d.dateString]).length;
              const percentage = days.length > 0 ? (completedCount / days.length) * 100 : 0;
              const isEditing = editingId === habit.id;

              return (
                  <div key={habit.id} className="grid border-b border-gray-300 hover:bg-yellow-50 text-xs h-8 group transition-colors" style={gridStyle}>
                      {/* Name */}
                      <div className="flex bg-white border-r border-black">
                           <div className="w-8 flex items-center justify-center bg-green-50 border-r border-gray-300 text-[10px] font-bold text-gray-600">
                              {index + 1}
                           </div>
                           <div className="flex-1 flex items-center pl-2 font-medium truncate text-gray-800 relative group/name">
                              {isEditing ? (
                                <div className="flex w-full items-center gap-1 pr-1">
                                  <input 
                                    className="flex-1 bg-white border border-blue-400 px-1 py-0.5 text-xs outline-none"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    onKeyDown={handleEditKeyDown}
                                    autoFocus
                                  />
                                  <button onClick={saveEdit} className="text-green-600 hover:text-green-800"><Save size={14}/></button>
                                  <button onClick={cancelEdit} className="text-red-500 hover:text-red-700"><X size={14}/></button>
                                </div>
                              ) : (
                                <>
                                  <span className="truncate flex-1" title={habit.name}>{habit.name}</span>
                                  <button 
                                    onClick={() => startEditing(habit)}
                                    className="opacity-0 group-hover/name:opacity-100 text-gray-400 hover:text-blue-500 mr-2 transition-opacity"
                                    title="Edit Name"
                                  >
                                    <Edit2 size={12} />
                                  </button>
                                </>
                              )}
                           </div>
                      </div>

                      {/* Goal - Display total days in month as dynamic goal, or static goalValue if preferred. 
                          Using length of days to make it accurate to the month. */}
                      <div className="flex items-center justify-center border-r border-black font-bold bg-white text-gray-600">
                          {days.length}
                      </div>

                      {/* Checkboxes */}
                      {days.map((day, dIdx) => {
                          const isCompleted = !!habit.completedDays[day.dateString];
                          return (
                            <div 
                                key={`chk-${dIdx}`} 
                                className={`flex items-center justify-center border-r border-gray-300 cursor-pointer transition-colors bg-white relative group-hover:bg-opacity-50`}
                                onClick={() => toggleHabit(habit.id, day.dateString)}
                            >
                               {/* Custom Checkbox Design */}
                               <div className={`w-5 h-5 border rounded-sm flex items-center justify-center shadow-sm transition-all duration-200 ${
                                   isCompleted
                                    ? 'bg-gray-700 border-gray-800' 
                                    : 'bg-white border-gray-300 hover:border-gray-500'
                               }`}>
                                   {isCompleted && <Check size={14} className="text-white" strokeWidth={3} />}
                               </div>
                            </div>
                          );
                      })}

                      {/* Row Summary */}
                      <div className="flex items-center justify-center bg-green-50 border-l border-black border-r border-white font-bold text-gray-700">
                          {completedCount}
                      </div>
                      <div className="flex items-center justify-center bg-green-50 border-r border-white font-bold text-gray-700">
                          {days.length - completedCount}
                      </div>
                      <div className="flex items-center justify-center bg-green-100 font-bold text-gray-800 text-[10px] relative overflow-hidden">
                           <div className="absolute inset-0 bg-green-400 opacity-40" style={{ width: `${percentage}%` }}></div>
                           <span className="relative z-10">{percentage.toFixed(1)}%</span>
                      </div>
                  </div>
              );
          })}
        </div>
      </div>
    </div>
  );
};

export default HabitTable;