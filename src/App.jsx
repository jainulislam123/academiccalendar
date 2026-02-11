import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  MapPin,
  Search,
  Bell,
} from "lucide-react";

// --- Mock Data: Indian Academic Calendar Events (2025-2026) ---
const ACADEMIC_EVENTS = [
  // 2025
  {
    date: "2025-06-15",
    title: "School Reopens (New Session)",
    type: "academic",
    description: "Attendance mandatory for all students.",
  },
  {
    date: "2025-07-20",
    title: "Unit Test I Begins",
    type: "exam",
    description: "Syllabus: Chapters 1-3",
  },
  {
    date: "2025-08-15",
    title: "Independence Day",
    type: "holiday",
    description: "Flag hoisting at 8:00 AM.",
  },
  {
    date: "2025-08-29",
    title: "National Sports Day",
    type: "event",
    description: "Inter-house competitions.",
  },
  {
    date: "2025-09-05",
    title: "Teachers Day",
    type: "event",
    description: "Half day for students. Cultural program.",
  },
  {
    date: "2025-10-02",
    title: "Gandhi Jayanti",
    type: "holiday",
    description: "National Holiday.",
  },
  {
    date: "2025-10-20",
    title: "Dussehra Break",
    type: "holiday",
    description: "School closed.",
  },
  {
    date: "2025-11-01",
    title: "Diwali Break Starts",
    type: "holiday",
    description: "School closed for 5 days.",
  },
  {
    date: "2025-11-14",
    title: "Childrens Day",
    type: "event",
    description: "Fete and stalls organized by teachers.",
  },
  {
    date: "2025-12-10",
    title: "Half Yearly Exams",
    type: "exam",
    description: "9:00 AM to 12:00 PM.",
  },
  {
    date: "2025-12-25",
    title: "Christmas",
    type: "holiday",
    description: "Winter break begins.",
  },

  // 2026
  {
    date: "2026-01-05",
    title: "School Reopens",
    type: "academic",
    description: "Winter timings apply (8:30 AM start).",
  },
  {
    date: "2026-01-26",
    title: "Republic Day",
    type: "holiday",
    description: "Parade participation required for NCC/Scouts.",
  },
  {
    date: "2026-09-09",
    title: "Jainul Sir Birth day ",
    type: "holiday",
    description: "Saraswati Puja in school hall.",
  },
  {
    date: "2026-02-28",
    title: "Science Exhibition",
    type: "event",
    description: "Open for parents from 10 AM.",
  },
  {
    date: "2026-03-04",
    title: "Holi",
    type: "holiday",
    description: "Festival of colors.",
  },
  {
    date: "2026-03-10",
    title: "Annual Final Exams",
    type: "exam",
    description: "Final assessment for all grades.",
  },
  {
    date: "2026-03-28",
    title: "Result Declaration",
    type: "academic",
    description: "PTM for result collection.",
  },
  {
    date: "2026-04-05",
    title: "New Session (2026-27)",
    type: "academic",
    description: "Books distribution.",
  },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Initialize with today selected
  useEffect(() => {
    setSelectedDate(new Date().getDate());
  }, []);

  // Helpers
  const getDaysInMonth = (year, month) =>
    new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  // Navigation
  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
    setSelectedDate(null);
    setSelectedEvent(null);
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
    setSelectedDate(null);
    setSelectedEvent(null);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date().getDate());
    setSelectedEvent(null);
  };

  // Derived State
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Filter events
  const currentMonthEvents = ACADEMIC_EVENTS.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const getEventsForDay = (day) => {
    return currentMonthEvents.filter(
      (e) => parseInt(e.date.split("-")[2]) === day,
    );
  };

  // Styles based on type
  const getTypeStyles = (type) => {
    switch (type) {
      case "holiday":
        return "bg-rose-100 text-rose-700 border-rose-200";
      case "exam":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "event":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "academic":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getDotColor = (type) => {
    switch (type) {
      case "holiday":
        return "bg-rose-500";
      case "exam":
        return "bg-purple-500";
      case "event":
        return "bg-amber-500";
      default:
        return "bg-blue-500";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-10">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-white font-bold">
              <img src="https://i.postimg.cc/13cMmTvQ/logo-(1).png" alt="" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              Sukhimon MI Institution
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={goToToday}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-md transition-colors"
            >
              Today
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
              <Bell size={18} />
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-4 lg:p-6">
        {/* Header Controls */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Academic Calendar
            </h1>
            <p className="text-slate-500 mt-1">Academic Session 2025-2026</p>
          </div>

          <div className="flex items-center bg-white rounded-xl shadow-sm border border-slate-200 p-1">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="px-6 py-1 font-semibold text-lg min-w-[160px] text-center">
              {MONTHS[month]} {year}
            </div>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Calendar Grid */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
                {DAYS.map((day, idx) => (
                  <div
                    key={day}
                    className={`
                    text-center text-xs font-bold uppercase py-3 tracking-wider
                    ${idx === 0 ? "text-rose-500" : "text-slate-500"}
                  `}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 auto-rows-fr">
                {/* Empty slots */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="min-h-[80px] md:min-h-[120px] bg-slate-50/30 border-b border-r border-slate-100"
                  />
                ))}

                {/* Actual Days */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dayEvents = getEventsForDay(day);
                  const fullDate = new Date(year, month, day);
                  const isToday =
                    new Date().toDateString() === fullDate.toDateString();
                  const isSelected = selectedDate === day;
                  const isWeekend = fullDate.getDay() === 0;

                  return (
                    <div
                      key={day}
                      onClick={() => {
                        setSelectedDate(day);
                        setSelectedEvent(null);
                      }}
                      className={`
                        relative min-h-[80px] md:min-h-[120px] p-2 border-b border-r border-slate-100 cursor-pointer transition-all group
                        ${isSelected ? "bg-indigo-50/50 ring-inset ring-2 ring-indigo-500 z-10" : "hover:bg-slate-50"}
                        ${isToday ? "bg-indigo-50/30" : ""}
                      `}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className={`
                          text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full
                          ${isToday ? "bg-indigo-600 text-white shadow-md" : isWeekend ? "text-rose-500" : "text-slate-700"}
                        `}
                        >
                          {day}
                        </span>
                      </div>

                      {/* Desktop Events View */}
                      <div className="mt-2 space-y-1 hidden md:block">
                        {dayEvents.slice(0, 3).map((ev, idx) => (
                          <div
                            key={idx}
                            className={`text-[10px] px-1.5 py-0.5 rounded truncate font-medium border-l-2 ${getTypeStyles(ev.type)}`}
                            title={ev.title}
                          >
                            {ev.title}
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div className="text-[10px] text-slate-400 pl-1">
                            +{dayEvents.length - 3} more
                          </div>
                        )}
                      </div>

                      {/* Mobile Dots View */}
                      <div className="mt-1 flex flex-wrap gap-1 md:hidden justify-center">
                        {dayEvents.map((ev, idx) => (
                          <div
                            key={idx}
                            className={`w-1.5 h-1.5 rounded-full ${getDotColor(ev.type)}`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div> Holiday
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div> Exam
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div> Event
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>{" "}
                Academic
              </div>
            </div>
          </div>

          {/* Sidebar Info Panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Selected Date Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-800">
                  {selectedDate
                    ? `${selectedDate} ${MONTHS[month]}`
                    : "Select a date"}
                </h3>
                <span className="text-sm text-slate-400 font-medium">
                  {year}
                </span>
              </div>

              {selectedDate ? (
                <div className="space-y-3">
                  {getEventsForDay(selectedDate).length > 0 ? (
                    getEventsForDay(selectedDate).map((ev, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border ${getTypeStyles(ev.type)}`}
                      >
                        <div className="flex items-start justify-between">
                          <h4 className="font-semibold text-sm">{ev.title}</h4>
                          {/* Chip */}
                          <span className="text-[10px] uppercase font-bold tracking-wider opacity-70 border border-current px-1 rounded">
                            {ev.type}
                          </span>
                        </div>
                        {ev.description && (
                          <p className="text-xs mt-1 opacity-90">
                            {ev.description}
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-slate-400">
                      <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CalendarIcon size={20} />
                      </div>
                      <p className="text-sm">No events scheduled</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Click a date on the calendar to see details.
                </p>
              )}
            </div>

            {/* Upcoming List */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                Upcoming in {MONTHS[month]}
              </h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {currentMonthEvents.length > 0 ? (
                  currentMonthEvents
                    .sort((a, b) => new Date(a.date) - new Date(b.date))
                    .map((ev, idx) => {
                      const d = parseInt(ev.date.split("-")[2]);
                      const isPast =
                        d < new Date().getDate() &&
                        month === new Date().getMonth();

                      return (
                        <div
                          key={idx}
                          className={`flex gap-3 group ${isPast ? "opacity-50" : ""}`}
                        >
                          <div
                            className={`
                            flex-shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center
                            ${isPast ? "bg-slate-100 text-slate-400" : "bg-indigo-50 text-indigo-600"}
                          `}
                          >
                            <span className="text-[10px] font-bold uppercase">
                              {MONTHS[month].substring(0, 3)}
                            </span>
                            <span className="text-lg font-bold leading-none">
                              {d}
                            </span>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                              {ev.title}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[180px]">
                              {ev.description || ev.type}
                            </p>
                          </div>
                        </div>
                      );
                    })
                ) : (
                  <p className="text-sm text-slate-400">
                    No upcoming events this month.
                  </p>
                )}
              </div>
            </div>

            {/* Quick Stats or Notice */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-start gap-3">
                <Bell className="w-6 h-6 shrink-0 opacity-80" />
                <div>
                  <h4 className="font-bold text-lg">Exam Alert</h4>
                  <p className="text-sm opacity-90 mt-1 leading-relaxed">
                    Annual final exams are approaching in March. Please ensure
                    syllabus completion by Feb 28th.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
