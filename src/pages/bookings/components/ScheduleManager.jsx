import { useState } from 'react';

const SCHEDULE = [
  { day: 'Lunes a Viernes (Mañana)', hours: '08:00 AM — 12:30 PM' },
  { day: 'Lunes a Viernes (Tarde)', hours: '02:00 PM — 06:00 PM' },
  { day: 'Sábados y Festivos', hours: '09:00 AM — 04:00 PM' },
];

/**
 * Franjas de disponibilidad del diseño original. El estado es local: no se
 * persiste en JSON Server porque no está en los requisitos de reservas.
 */
export function ScheduleManager() {
  const [active, setActive] = useState(SCHEDULE.map(item => item.day));
  const toggle = day =>
    setActive(prev =>
      prev.includes(day) ? prev.filter(item => item !== day) : [...prev, day]
    );

  return (
    <div className="flex flex-col gap-3 text-xs">
      {SCHEDULE.map(({ day, hours }) => (
        <label
          key={day}
          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer"
        >
          <div>
            <div className="font-bold text-slate-800">{day}</div>
            <div className="text-slate-500">{hours}</div>
          </div>
          <input
            type="checkbox"
            checked={active.includes(day)}
            onChange={() => toggle(day)}
            className="w-4 h-4 accent-brand-600"
          />
        </label>
      ))}
    </div>
  );
}
