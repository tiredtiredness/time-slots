const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export const WeekDaysRow = () => {
  return (
    <div className='grid grid-cols-7 gap-1 mb-0.5 md:mb-2'>
      {weekDays.map(day => (
        <div key={day} className='py-1 text-xs font-semibold text-center sm:text-base'>
          {day}
        </div>
      ))}
    </div>
  );
};
