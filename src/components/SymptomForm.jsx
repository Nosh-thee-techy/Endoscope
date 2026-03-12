import React, { useState } from 'react';
import BodyMap from './BodyMap';

const TRIGGERS = [
  'stress',
  'spicy_or_heavy_food',
  'intense_exercise',
  'poor_sleep'
];

const MOODS = [
  { id: 'low', icon: '😔', label: 'Low' },
  { id: 'okay', icon: '😐', label: 'Okay' },
  { id: 'hopeful', icon: '🙂', label: 'Hopeful' }
];

function SymptomForm({ onSave, saving }) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(todayStr);
  const [cycleDay, setCycleDay] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [painLocations, setPainLocations] = useState([]);
  const [triggers, setTriggers] = useState([]);
  const [mood, setMood] = useState('');
  const [energy, setEnergy] = useState(5);
  const [bleeding, setBleeding] = useState('none');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const toggleTrigger = (id) => {
    if (triggers.includes(id)) {
      setTriggers(triggers.filter((t) => t !== id));
    } else {
      setTriggers([...triggers, id]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!date) {
      setError('Please choose a date.');
      return;
    }

    if (!painLocations.length && Number(intensity) > 0) {
      setError('Please tap at least one area where you feel pain.');
      return;
    }

    const entry = {
      date,
      createdAt: new Date().toISOString(),
      cycleDay: cycleDay ? Number(cycleDay) : null,
      intensity: Number(intensity),
      painLocations,
      triggers,
      mood,
      energy: Number(energy),
      bleeding,
      notes
    };

    onSave(entry, () => {
      setNotes('');
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Symptom log form">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-medium text-slate-600 mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-endo-light focus:border-endo-light bg-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-slate-600 mb-1">
            Cycle day (optional)
          </label>
          <input
            type="number"
            min="1"
            max="60"
            value={cycleDay}
            onChange={(e) => setCycleDay(e.target.value)}
            placeholder="e.g. 2"
            className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-endo-light focus:border-endo-light bg-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-medium text-slate-600 mb-1">
          Pain intensity today
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="0"
            max="10"
            value={intensity}
            onChange={(e) => setIntensity(e.target.value)}
            className="flex-1 accent-endo-light"
          />
          <div className="flex flex-col items-center text-[11px] text-slate-600 w-14">
            <span className="font-semibold">{intensity}/10</span>
            <span>{intensity >= 7 ? '😣' : intensity >= 4 ? '😕' : '🙂'}</span>
          </div>
        </div>
      </div>

      <BodyMap selectedZones={painLocations} onChange={setPainLocations} />

      <div>
        <p className="text-xs font-medium text-slate-600 mb-1">
          Triggers (choose any that apply)
        </p>
        <div className="flex flex-wrap gap-2 text-[11px]">
          {TRIGGERS.map((id) => {
            const active = triggers.includes(id);
            const labelMap = {
              stress: 'Stress',
              spicy_or_heavy_food: 'Spicy / heavy food',
              intense_exercise: 'Intense exercise',
              poor_sleep: 'Poor sleep'
            };
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleTrigger(id)}
                className={`px-2 py-1 rounded-full border transition ${
                  active
                    ? 'bg-endo-peach/10 border-endo-peach text-endo-dark'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-endo-peach/60'
                }`}
              >
                {labelMap[id]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs font-medium text-slate-600 mb-1">Mood</p>
          <div className="flex gap-2">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={`flex-1 rounded-xl border text-center py-1 text-[11px] transition ${
                  mood === m.id
                    ? 'bg-endo-light/15 border-endo-light text-endo-dark'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-endo-light/60'
                }`}
                aria-label={m.label}
              >
                <div>{m.icon}</div>
                <div>{m.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Energy level
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0"
              max="10"
              value={energy}
              onChange={(e) => setEnergy(e.target.value)}
              className="flex-1 accent-endo-gold"
            />
            <span className="text-[11px] text-slate-600 w-6 text-right">
              {energy}
            </span>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Bleeding today
        </label>
        <div className="flex gap-2 text-[11px]">
          {[
            { id: 'none', label: 'None' },
            { id: 'light', label: 'Light' },
            { id: 'medium', label: 'Medium' },
            { id: 'heavy', label: 'Heavy' }
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBleeding(opt.id)}
              className={`flex-1 rounded-full border py-1 transition ${
                bleeding === opt.id
                  ? 'bg-endo-gold/15 border-endo-gold text-endo-dark'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-endo-gold/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Anything else you want to remember about today?"
          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-endo-light focus:border-endo-light bg-white resize-none"
        />
      </div>

      {error && (
        <p className="text-[11px] text-red-500 bg-red-50 border border-red-100 rounded-lg px-2 py-1.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-gradient-to-r from-endo-light to-endo-dark text-white text-sm font-semibold py-2.5 shadow-soft hover:opacity-95 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {saving ? 'Saving entry…' : 'Save today’s entry'}
      </button>
    </form>
  );
}

export default SymptomForm;

