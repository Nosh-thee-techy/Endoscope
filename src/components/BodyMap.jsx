import React from 'react';

const BODY_ZONES = [
  { id: 'head', label: 'Head / Neck' },
  { id: 'shoulders', label: 'Shoulders' },
  { id: 'upper_abdomen', label: 'Upper abdomen' },
  { id: 'lower_abdomen', label: 'Lower abdomen' },
  { id: 'pelvis', label: 'Pelvis' },
  { id: 'lower_back', label: 'Lower back' },
  { id: 'legs', label: 'Legs' }
];

function BodyMap({ selectedZones, onChange }) {
  const toggleZone = (id) => {
    if (selectedZones.includes(id)) {
      onChange(selectedZones.filter((z) => z !== id));
    } else {
      onChange([...selectedZones, id]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium text-slate-600">
          Where do you feel pain today?
        </p>
        {selectedZones.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-[11px] text-endo-dark underline"
          >
            Clear
          </button>
        )}
      </div>
      <div
        className="grid grid-cols-3 gap-2 text-[11px]"
        aria-label="Body pain areas"
      >
        {BODY_ZONES.map((zone) => {
          const active = selectedZones.includes(zone.id);
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => toggleZone(zone.id)}
              className={`aspect-square rounded-xl border text-center px-1 flex items-center justify-center transition text-[11px] leading-tight ${
                active
                  ? 'bg-endo-light/15 border-endo-light text-endo-dark shadow-soft'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-endo-light/60'
              }`}
            >
              {zone.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BodyMap;

