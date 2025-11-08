export const groupDaysByWeeks = (
  days: Array<{ date: Date; weekDay: number; dayNumber: number }>
) => {
  const weeks: Array<Array<{ date: Date; weekDay: number; dayNumber: number } | null>> = [];
  let currentWeek: Array<{ date: Date; weekDay: number; dayNumber: number } | null> = [];

  const firstDay = days[0];
  for (let i = 0; i < firstDay.weekDay; i++) {
    currentWeek.push(null);
  }

  days.forEach(day => {
    currentWeek.push(day);

    if (currentWeek.length === 7 || day === days[days.length - 1]) {
      weeks.push([...currentWeek]);
      currentWeek = [];
    }
  });

  return weeks;
};
