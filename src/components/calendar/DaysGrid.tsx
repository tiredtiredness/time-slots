import { CalendarDay } from './CalendarDay';
import { getDaysInMonth } from '../../utils/getDaysInMonth';
import { groupDaysByWeeks } from '../../utils/groupDaysByWeeks';
import type { TCalendarDay } from '../../types/calendarDay.types';

type DaysGridProps = {
  year: number;
  month: number;
  onDayClick: (day: TCalendarDay) => void;
};

export const DaysGrid = ({ year, month, onDayClick }: DaysGridProps) => {
  const days = getDaysInMonth(year, month);
  const weeks = groupDaysByWeeks(days);

  return (
    <div className='grid grid-cols-7 gap-0.5'>
      {weeks.flat().map((day, index) => (
        <CalendarDay key={index} day={day} onClick={onDayClick} />
      ))}
    </div>
  );
};
