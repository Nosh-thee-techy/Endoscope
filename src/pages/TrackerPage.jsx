import React, { useEffect, useState } from 'react';
import SymptomForm from '../components/SymptomForm';
import EntriesCalendar from '../components/EntriesCalendar';
import { loadEntries, saveEntries } from '../utils/storage';

function TrackerPage() {
  const [entries, setEntries] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    try {
      const stored = loadEntries();
      setEntries(stored);
    } catch (e) {
      console.error(e);
      setLoadError('There was an issue loading your past entries.');
    }
  }, []);

  const handleSave = (entry, onDone) => {
    setSaving(true);
    try {
      const updated = [...entries, entry];
      setEntries(updated);
      saveEntries(updated);
      onDone?.();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <section className="endo-card">
        <h2 className="text-lg font-semibold text-endo-dark mb-1">
          Today&apos;s symptoms
        </h2>
        <p className="text-xs text-slate-600 mb-3">
          Take a minute to check in with your body. There are no right or wrong answers.
        </p>
        {loadError && (
          <p className="text-[11px] text-red-500 mb-2">{loadError}</p>
        )}
        <SymptomForm onSave={handleSave} saving={saving} />
      </section>

      <section className="endo-card">
        <EntriesCalendar entries={entries} />
      </section>
    </div>
  );
}

export default TrackerPage;
