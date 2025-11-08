import { useLiveQuery } from 'dexie-react-hooks';
import type { TCalendarDay } from '../../types/calendarDay.types';
import { db } from '../../config/db';
import { formatSlotTime } from '../../utils/formatSlotTime';
import { useSlotsWithClients } from '../../hooks/useSlotsWithClients';

export const CalendarDay = ({
  day,
  onClick,
}: {
  day: TCalendarDay | null;
  onClick: (day: TCalendarDay) => void;
}) => {
  const dates = useLiveQuery(() => db.dates.toArray());
  const slots = useSlotsWithClients(day?.date, [day]);

  const isToday = day?.date.toDateString() === new Date().toDateString();

  if (!day) {
    return <div></div>;
  }

  const isDayOff = dates?.some(date => date.date === day.date.toISOString() && date.isOff) || false;

  if (!slots) return;

  return (
    <div
      className={`
    cursor-pointer min-h-20 rounded-lg p-1 flex flex-col 
    sm:p-2 ${isToday && 'border-2 border-blue-500'}
    ${slots?.length > 0 ? ' bg-green-100' : 'bg-stone-100'}
    hover:brightness-95 transition-all duration-150
  `}
      onClick={() => onClick(day)}
    >
      <div
        className={`
          text-xs font-medium mb-1
          sm:text-sm
          ${isDayOff ? 'text-red-600' : 'text-gray-700'}
        `}
      >
        {day.dayNumber}
      </div>

      {!isDayOff && (
        <div className='flex-1'>
          {slots?.map(
            (time, index) =>
              !time.isReserved && (
                <div
                  key={index}
                  className={`
              text-[10px] text-wrap ${
                time.client
                  ? 'bg-stone-100 text-gray-700 border border-stone-200'
                  : 'bg-green-200 text-green-900 border border-green-300'
              }  px-1 rounded mb-0.5 
              truncate text-center 
              sm:text-xs`}
                >
                  {formatSlotTime(time?.startTime, time?.endTime)}
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
};
