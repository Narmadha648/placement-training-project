import { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameDay, addMonths, subMonths } from 'date-fns';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { mockCalendarEvents } from '../../data/mockData';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalIcon } from 'lucide-react';

const typeColors = {
  appointment: { bg: 'bg-blue-500', light: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  medicine: { bg: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  birthday: { bg: 'bg-yellow-500', light: 'bg-yellow-50 text-yellow-700', dot: 'bg-yellow-500' },
  vaccination: { bg: 'bg-purple-500', light: 'bg-purple-50 text-purple-700', dot: 'bg-purple-500' },
  bill: { bg: 'bg-red-500', light: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
};

const CalendarPage = () => {
  const { darkMode } = useApp();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selected, setSelected] = useState(new Date());
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const rows = [];
  let day = startDate;
  while (day <= endDate) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      week.push(day);
      day = addDays(day, 1);
    }
    rows.push(week);
  }

  const getEventsForDay = (d) => mockCalendarEvents.filter(e => isSameDay(new Date(e.date), d));
  const selectedEvents = getEventsForDay(selected);

  const upcomingEvents = mockCalendarEvents
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Smart Calendar</h1>
          <p className={`text-sm mt-1 ${sub}`}>AI-powered schedule management</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90">
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <GlassCard hover={false}>
            {/* Month navigation */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <ChevronLeft className={`w-5 h-5 ${text}`} />
              </button>
              <h2 className={`text-lg font-bold ${text}`}>{format(currentMonth, 'MMMM yyyy')}</h2>
              <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <ChevronRight className={`w-5 h-5 ${text}`} />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className={`text-center text-xs font-semibold py-2 ${sub}`}>{d}</div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="space-y-1">
              {rows.map((week, wi) => (
                <div key={wi} className="grid grid-cols-7">
                  {week.map((day, di) => {
                    const events = getEventsForDay(day);
                    const isSelected = isSameDay(day, selected);
                    const isToday = isSameDay(day, new Date());
                    const isCurrentMonth = day.getMonth() === currentMonth.getMonth();

                    return (
                      <motion.button
                        key={di}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => setSelected(day)}
                        className={`relative flex flex-col items-center p-1 rounded-xl transition-all ${
                          isSelected ? 'gradient-primary text-white shadow-glow-blue' :
                          isToday ? darkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600' :
                          isCurrentMonth
                            ? darkMode ? 'text-white hover:bg-white/5' : 'text-gray-800 hover:bg-gray-50'
                            : darkMode ? 'text-gray-600' : 'text-gray-300'
                        }`}
                      >
                        <span className="text-sm font-medium h-7 w-7 flex items-center justify-center">
                          {format(day, 'd')}
                        </span>
                        {events.length > 0 && isCurrentMonth && (
                          <div className="flex gap-0.5 mt-0.5">
                            {events.slice(0, 3).map((e, ei) => (
                              <div key={ei} className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : typeColors[e.type]?.dot || 'bg-blue-400'}`} />
                            ))}
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Selected day events */}
            {selectedEvents.length > 0 && (
              <div className={`mt-4 pt-4 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <h3 className={`text-sm font-bold ${text} mb-3`}>
                  Events on {format(selected, 'MMMM d')}
                </h3>
                <div className="space-y-2">
                  {selectedEvents.map(event => (
                    <div key={event.id} className={`flex items-center gap-3 p-2.5 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${typeColors[event.type]?.dot}`} />
                      <span className={`text-sm ${text}`}>{event.title}</span>
                      <span className={`text-xs ml-auto px-2 py-0.5 rounded-full capitalize ${typeColors[event.type]?.light}`}>{event.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {selectedEvents.length === 0 && (
              <div className={`mt-4 pt-4 border-t text-center ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <p className={`text-sm ${sub}`}>No events on {format(selected, 'MMMM d')}</p>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Upcoming events */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <CalIcon className="w-4 h-4 text-blue-500" />
              <h3 className={`font-bold ${text}`}>Upcoming</h3>
            </div>
            <div className="space-y-3">
              {upcomingEvents.slice(0, 5).map(event => (
                <div key={event.id} className={`flex items-start gap-3 p-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <div className="text-center min-w-[40px]">
                    <p className={`text-xs font-bold ${text}`}>{format(new Date(event.date), 'dd')}</p>
                    <p className="text-xs text-gray-400">{format(new Date(event.date), 'MMM')}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${text} truncate`}>{event.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize inline-block mt-0.5 ${typeColors[event.type]?.light}`}>
                      {event.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Event type legend */}
          <GlassCard hover={false}>
            <h3 className={`font-bold ${text} mb-3`}>Event Types</h3>
            <div className="space-y-2">
              {Object.entries(typeColors).map(([type, colors]) => (
                <div key={type} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${colors.dot}`} />
                  <span className={`text-sm capitalize ${sub}`}>{type}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* AI suggestion */}
          <GlassCard hover={false} className="gradient-card border-blue-100">
            <p className="text-sm font-bold text-blue-700 mb-2">🤖 AI Suggestion</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              You have a doctor appointment TODAY at 3 PM. Based on traffic patterns, I recommend leaving at 2:30 PM.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
