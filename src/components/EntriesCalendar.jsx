import React from 'react';

function groupByDate(entries) {
  const map = new Map();
  entries.forEach((e) => {
    const key = e.date;
    const current = map.get(key) || [];
    current.push(e);
    map.set(key, current);
  });
  return Array.from(map.entries())
    .map(([date, dayEntries]) => ({
      date,
      entries: dayEntries,
      maxIntensity: Math.max(...dayEntries.map((d) => d.intensity || 0))
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function intensityColor(intensity) {
  if (intensity >= 8) return 'bg-red-500';
  if (intensity >= 6) return 'bg-endo-peach';
  if (intensity >= 3) return 'bg-endo-light';
  return 'bg-slate-300';
}

function EntriesCalendar({ entries }) {
  if (!entries.length) {
    return (
      <p className="text-xs text-slate-500">
        Your recent logs will appear here so you can spot patterns over time.
      </p>
    );
  }

  const grouped = groupByDate(entries);

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-600">
        Recent days you logged
      </p>
      <ul className="space-y-1 max-h-44 overflow-y-auto pr-1">
        {grouped.map((day) => (
          <li
            key={day.date}
            className="flex items-center justify-between rounded-lg px-2 py-1.5 bg-slate-50 border border-slate-100"
          >
            <div>
              <p className="text-xs font-medium text-slate-700">
                {new Date(day.date).toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric'
                })}
              </p>
              <p className="text-[11px] text-slate-500">
                {day.entries.length} entr{day.entries.length > 1 ? 'ies' : 'y'} ·
                max pain {day.maxIntensity}/10
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={`h-2.5 w-10 rounded-full ${intensityColor(
                  day.maxIntensity
                )}`}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EntriesCalendar;

