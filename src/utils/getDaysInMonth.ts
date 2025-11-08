export const getDaysInMonth = (year: number, month: number) => {
  const date = new Date(Date.UTC(year, month, 1));
  const days = [];
  while (date.getUTCMonth() === month) {
    const weekDay = date.getUTCDay() === 0 ? 6 : date.getUTCDay() - 1;
    days.push({
      date: new Date(date),
      weekDay,
      dayNumber: date.getUTCDate(),
    });
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return days;
};
