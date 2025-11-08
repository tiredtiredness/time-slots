import { ru } from 'date-fns/locale';
import { Button } from '@heroui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Month } from 'date-fns';

type CalendarHeaderProps = {
  month: number;
  year: number;
  setMonth: (month: number) => void;
  setYear: (year: number) => void;
};

export const CalendarHeader = ({ month, year, setMonth, setYear }: CalendarHeaderProps) => {
  const today = new Date();

  const currentIndex = today.getFullYear() * 12 + today.getMonth();
  const displayedIndex = year * 12 + month;

  const isLeftArrowDisabled = currentIndex - displayedIndex >= 2;
  const isRightArrowDisabled = displayedIndex - currentIndex >= 2;

  const handleLeftArrow = () => {
    if (isLeftArrowDisabled) return;
    const newIndex = displayedIndex - 1;
    setYear(Math.floor(newIndex / 12));
    setMonth(newIndex % 12);
  };

  const handleRightArrow = () => {
    if (isRightArrowDisabled) return;
    const newIndex = displayedIndex + 1;
    setYear(Math.floor(newIndex / 12));
    setMonth(newIndex % 12);
  };

  return (
    <div className='flex justify-between gap-2 mb-2 text-center sm:mb-6'>
      <Button
        size='sm'
        isIconOnly
        onPress={handleLeftArrow}
        isDisabled={isLeftArrowDisabled}
        variant='bordered'
        color='primary'
      >
        <ChevronLeft />
      </Button>
      <h2 className='text-lg font-bold capitalize sm:text-2xl '>
        {ru.localize.month(month as Month)} {year}
      </h2>
      <Button
        size='sm'
        isIconOnly
        onPress={handleRightArrow}
        isDisabled={isRightArrowDisabled}
        variant='bordered'
        color='primary'
      >
        <ChevronRight />
      </Button>
    </div>
  );
};
