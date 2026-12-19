import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Coffee, Flag } from 'lucide-react';
import { EASE_SMOOTH } from '@/lib/animations';

export interface CalendarEvent {
  day: string;
  description: string;
  type: 'holiday' | 'event' | 'recess';
}

interface CalendarMonthProps {
  month: string;
  events: CalendarEvent[];
}

const CalendarMonth: React.FC<CalendarMonthProps> = ({ month, events }) => {
  const getTypeInfo = (type: string) => {
    switch (type) {
      case 'holiday':
        return {
          icon: <Flag className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />,
          label: 'Feriado',
          badgeClasses: 'bg-red-50 text-red-800 border-red-200',
          dayClasses: 'bg-red-50 text-red-800 border-red-200',
        };
      case 'event':
        return {
          icon: <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />,
          label: 'Efeméride',
          badgeClasses: 'bg-primary/10 text-primary border-primary/20',
          dayClasses: 'bg-primary/10 text-primary border-primary/20',
        };
      case 'recess':
        return {
          icon: <Coffee className="h-4 w-4 text-amber-800 shrink-0" aria-hidden="true" />,
          label: 'Receso',
          badgeClasses: 'bg-amber-50 text-amber-900 border-amber-200',
          dayClasses: 'bg-amber-50 text-amber-900 border-amber-200',
        };
      default:
        return {
          icon: <Calendar className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />,
          label: 'Actividad',
          badgeClasses: 'bg-surface text-foreground border-border',
          dayClasses: 'bg-surface text-foreground border-border',
        };
    }
  };

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
      className="rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-border pb-3.5">
        <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">{month}</h3>
        <span className="font-mono text-xs text-muted-foreground">
          {events.length} {events.length === 1 ? 'fecha' : 'fechas'}
        </span>
      </div>

      <ul className="divide-y divide-border">
        {events.map((event, index) => {
          const typeInfo = getTypeInfo(event.type);
          return (
            <li
              key={`${event.day}-${index}`}
              className="flex flex-col gap-2.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="flex min-w-0 items-start gap-3 sm:items-center">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${typeInfo.dayClasses}`}
                >
                  {typeInfo.icon}
                  <span>Día {event.day}</span>
                </span>
                <p className="min-w-0 break-words text-sm font-medium leading-snug text-foreground">
                  {event.description}
                </p>
              </div>
              <span
                className={`self-start shrink-0 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold sm:self-center ${typeInfo.badgeClasses}`}
              >
                {typeInfo.label}
              </span>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
};

export default CalendarMonth;
