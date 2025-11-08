import { getDaysInMonth } from '../../utils/getDaysInMonth';
import { formatSlotTime } from '../../utils/formatSlotTime';
import { db } from '../../config/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { useMonthSlotsWithClients } from '../../hooks/useMonthSlotsWithClients';
import type { TCalendarDay } from '../../types/calendarDay.types';

interface DaysListViewProps {
  year: number;
  month: number;
  onDayClick: (day: TCalendarDay) => void;
}

export const DaysListView = ({ year, month, onDayClick }: DaysListViewProps) => {
  const days = getDaysInMonth(year, month);

  const monthSlots = useMonthSlotsWithClients(year, month);
  const dates = useLiveQuery(() => db.dates.toArray(), []);

  if (!monthSlots) return null;

  return (
    <div className='space-y-2'>
      {days.map(day => {
        const dateIso = day.date.toISOString();
        const slots = monthSlots.filter(s => s.date === dateIso);
        const isDayOff = dates?.some(d => d.date === dateIso && d.isOff);

        return (
          <div
            key={dateIso}
            onClick={() => onDayClick(day)}
            className={`
              cursor-pointer rounded-lg p-3 
              ${slots.length > 0 ? 'bg-green-100 ' : 'bg-stone-100'}
              hover:brightness-95 transition
            `}
          >
            <div className='flex items-center justify-between'>
              <span className={`font-semibold ${isDayOff ? 'text-red-600' : 'text-gray-700'}`}>
                {day.date.toLocaleDateString('ru-RU', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                })}
              </span>

              {isDayOff && <span className='text-sm text-red-600'>Выходной</span>}
            </div>

            {!isDayOff && slots.length > 0 && (
              <ul className='mt-2 space-y-1 text-sm'>
                {slots.map((slot, index) => {
                  const hasClient = !!slot.client;
                  return (
                    <li
                      key={index}
                      className={`
                        flex justify-between px-2 py-1 rounded border truncate text-xs
                        ${
                          hasClient
                            ? 'bg-stone-100 text-gray-700 border-stone-200'
                            : 'bg-green-200 text-green-900 border-green-300'
                        }
                      `}
                    >
                      <span>{formatSlotTime(slot.startTime, slot.endTime)}</span>
                      <span className='opacity-80'>
                        {hasClient
                          ? `${slot?.client?.firstName} ${slot?.client?.lastName}`
                          : 'Свободно'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
};
