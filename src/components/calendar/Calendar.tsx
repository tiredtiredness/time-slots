import { useState } from 'react';
import type { TCalendarDay } from '../../types/calendarDay.types';
import { WeekDaysRow } from './WeekDaysRow';
import { DaysGrid } from './DaysGrid';
import { CalendarHeader } from './CalendarHeader';
import { SlotListModal } from '../slot-list-modal/SlotListModal';
import { AddSlotModal } from '../add-slot-modal/AddSlotModal';
import { DaysListView } from './DaysListView';

export const Calendar = ({ mode }: { mode: 'calendar' | 'list' }) => {
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [day, setDay] = useState<TCalendarDay | null>(null);

  const [isAddingSlot, setIsAddingSlot] = useState(false);

  const handleDayClick = (day: TCalendarDay) => {
    setDay(prev => (prev?.date.toISOString() === day.date.toISOString() ? null : day));
  };

  const handleCloseEditor = () => setDay(null);

  return (
    <div className='w-full max-w-4xl p-2 mx-auto space-y-6 md:mb-15 mb-17 sm:p-4'>
      {day && (
        <AddSlotModal
          day={day}
          isOpen={!!day && isAddingSlot}
          onOpenChange={() => setIsAddingSlot(!isAddingSlot)}
        />
      )}

      {day && (
        <SlotListModal
          day={day}
          isOpen={day && !isAddingSlot}
          onOpenChange={handleCloseEditor}
          onAddSlot={() => setIsAddingSlot(true)}
        />
      )}

      <CalendarHeader month={month} year={year} setMonth={setMonth} setYear={setYear} />

      {mode === 'calendar' && (
        <>
          <WeekDaysRow />
          <DaysGrid month={month} year={year} onDayClick={handleDayClick} />
        </>
      )}

      {mode === 'list' && <DaysListView month={month} year={year} onDayClick={handleDayClick} />}
    </div>
  );
};
