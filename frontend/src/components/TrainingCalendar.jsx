import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  recentDate: () => faker.date?.recent?.({ days: 60 }) || new Date(),
  futureDate: () => faker.date?.future?.({ years: 0.1 }) || new Date(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const workoutTypes = [
  { name: 'Pull Day', color: '#5E6AD2', icon: 'Dumbbell' },
  { name: 'Push Day', color: '#FF3621', icon: 'Flame' },
  { name: 'Leg Day', color: '#22C55E', icon: 'Footprints' },
  { name: 'Core Training', color: '#F59E0B', icon: 'Target' },
  { name: 'Skill Work', color: '#8B5CF6', icon: 'Sparkles' },
  { name: 'Mobility', color: '#06B6D4', icon: 'Wind' },
  { name: 'Rest Day', color: '#64748B', icon: 'Moon' },
];

const generateDefaultEvents = () => {
  const events = [];
  const today = new Date();
  
  for (let i = -30; i < 30; i++) {
    if (fake.int({ min: 0, max: 10 }) > 4) {
      const eventDate = new Date(today);
      eventDate.setDate(today.getDate() + i);
      const workout = workoutTypes[fake.int({ min: 0, max: workoutTypes.length - 1 })];
      events.push({
        id: fake.uuid(),
        date: eventDate.toISOString().split('T')[0],
        title: workout.name,
        color: workout.color,
        icon: workout.icon,
        duration: fake.int({ min: 30, max: 90 }),
        completed: i < 0 ? fake.int({ min: 0, max: 10 }) > 2 : false,
      });
    }
  }
  return events;
};

function TrainingCalendar({ calendarEvents }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [events] = useState(() => calendarEvents || generateDefaultEvents());
  const [viewMode, setViewMode] = useState('month');

  const ChevronLeftIcon = Icons?.ChevronLeft || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const CircleIcon = Icons?.Circle || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const GridIcon = Icons?.Grid3X3 || Icons.HelpCircle;
  const ListIcon = Icons?.List || Icons.HelpCircle;

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    return { daysInMonth, startingDay, year, month };
  };

  const { daysInMonth, startingDay, year, month } = getDaysInMonth(currentDate);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date().toISOString().split('T')[0]);
  };

  const getEventsForDate = (dateString) => {
    return events.filter(event => event.date === dateString);
  };

  const formatDateString = (day) => {
    const d = new Date(year, month, day);
    return d.toISOString().split('T')[0];
  };

  const isToday = (day) => {
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === month && 
           today.getFullYear() === year;
  };

  const isPastDate = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(year, month, day);
    return checkDate < today;
  };

  const getIconComponent = (iconName) => {
    return Icons?.[iconName] || Icons.HelpCircle;
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalCells = Math.ceil((startingDay + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      const day = i - startingDay + 1;
      const isValidDay = day > 0 && day <= daysInMonth;
      const dateString = isValidDay ? formatDateString(day) : null;
      const dayEvents = isValidDay ? getEventsForDate(dateString) : [];
      const isSelected = dateString === selectedDate;
      const todayClass = isValidDay && isToday(day);
      const pastClass = isValidDay && isPastDate(day);

      days.push(
        <div
          key={i}
          onClick={() => isValidDay && setSelectedDate(dateString)}
          className={`
            relative min-h-[100px] p-2 border-b border-r border-white/5
            transition-all duration-250 cursor-pointer
            ${isValidDay ? 'hover:bg-white/[0.03]' : 'bg-[#0a0a0c]'}
            ${isSelected ? 'bg-[#5E6AD2]/10 ring-1 ring-inset ring-[#5E6AD2]/30' : ''}
          `}
        >
          {isValidDay && (
            <>
              <div className={`
                flex items-center justify-center w-8 h-8 rounded-lg text-sm font-medium
                transition-all duration-250
                ${todayClass ? 'bg-[#5E6AD2] text-white' : ''}
                ${pastClass && !todayClass ? 'text-white/40' : 'text-white/80'}
                ${isSelected && !todayClass ? 'text-[#5E6AD2]' : ''}
              `}>
                {day}
              </div>
              <div className="mt-1 space-y-1 overflow-hidden max-h-[60px]">
                {dayEvents.slice(0, 2).map((event) => {
                  const EventIcon = getIconComponent(event.icon);
                  return (
                    <div
                      key={event.id}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium truncate"
                      style={{ 
                        backgroundColor: `${event.color}20`,
                        color: event.color 
                      }}
                    >
                      <EventIcon className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{event.title}</span>
                      {event.completed && (
                        <CheckCircleIcon className="w-3 h-3 flex-shrink-0 ml-auto" />
                      )}
                    </div>
                  );
                })}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-white/40 px-2">
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      );
    }
    return days;
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="w-full bg-[#0d0d10] rounded-2xl border border-white/[0.06] overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
      <div className="p-6 border-b border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateMonth(-1)}
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/60 hover:text-white hover:bg-white/[0.06] transition-all duration-250"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateMonth(1)}
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/60 hover:text-white hover:bg-white/[0.06] transition-all duration-250"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
            <h2 className="text-xl font-semibold text-white tracking-tight">
              {monthNames[month]} {year}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={goToToday}
              className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/70 text-sm font-medium hover:text-white hover:bg-white/[0.06] transition-all duration-250 flex items-center gap-2"
            >
              <CalendarIcon className="w-4 h-4" />
              Today
            </button>
            <div className="flex items-center bg-white/[0.03] border border-white/[0.06] rounded-lg p-1">
              <button
                onClick={() => setViewMode('month')}
                className={`p-2 rounded-md transition-all duration-250 ${
                  viewMode === 'month' 
                    ? 'bg-[#5E6AD2] text-white shadow-[0_0_20px_rgba(94,106,210,0.4)]' 
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <GridIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-all duration-250 ${
                  viewMode === 'list' 
                    ? 'bg-[#5E6AD2] text-white shadow-[0_0_20px_rgba(94,106,210,0.4)]' 
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
            <button className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white text-sm font-medium hover:bg-[#4c5ac0] transition-all duration-250 flex items-center gap-2 shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)]">
              <PlusIcon className="w-4 h-4" />
              Add Workout
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        <div className="flex-1">
          <div className="grid grid-cols-7 border-b border-white/[0.06]">
            {dayNames.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-semibold text-white/40 uppercase tracking-wider border-r border-white/5 last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {renderCalendarDays()}
          </div>
        </div>

        {selectedDate && (
          <div className="w-80 border-l border-white/[0.06] bg-[#0a0a0c]">
            <div className="p-4 border-b border-white/[0.06]">
              <h3 className="text-lg font-semibold text-white">
                {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
                })}
              </h3>
              <p className="text-sm text-white/40 mt-1">
                {selectedDateEvents.length} workout{selectedDateEvents.length !== 1 ? 's' : ''} scheduled
              </p>
            </div>
            <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
              {selectedDateEvents.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center mx-auto mb-3">
                    <CalendarIcon className="w-6 h-6 text-white/30" />
                  </div>
                  <p className="text-white/40 text-sm">No workouts scheduled</p>
                  <button className="mt-3 text-[#5E6AD2] text-sm font-medium hover:text-[#7c86e0] transition-colors">
                    + Add a workout
                  </button>
                </div>
              ) : (
                selectedDateEvents.map((event) => {
                  const EventIcon = getIconComponent(event.icon);
                  return (
                    <div
                      key={event.id}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${event.color}20` }}
                        >
                          <EventIcon className="w-5 h-5" style={{ color: event.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-white truncate">{event.title}</h4>
                            {event.completed ? (
                              <CheckCircleIcon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            ) : (
                              <CircleIcon className="w-4 h-4 text-white/20 flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-sm text-white/40">
                            <span className="flex items-center gap-1">
                              <ClockIcon className="w-3.5 h-3.5" />
                              {event.duration} min
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: `${event.color}15`,
                                color: event.color 
                              }}
                            >
                              {event.completed ? 'Completed' : 'Scheduled'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/[0.06] bg-[#0a0a0c]">
        <div className="flex items-center justify-center gap-6 flex-wrap">
          {workoutTypes.slice(0, 6).map((type) => {
            const TypeIcon = getIconComponent(type.icon);
            return (
              <div key={type.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: type.color }}
                />
                <TypeIcon className="w-3.5 h-3.5" style={{ color: type.color }} />
                <span className="text-xs text-white/50">{type.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default TrainingCalendar;