import { parseISO } from 'date-fns';

export const formatSlotTime = (startTime: string, endTime?: string) => {
  const formatTime = (ISODate: string) =>
    `${parseISO(ISODate).getHours()}:${parseISO(ISODate).getMinutes().toString().padStart(2, '0')}`;

  const formattedStartTime = formatTime(startTime);
  if (!endTime) {
    return formattedStartTime;
  }
  return `${formattedStartTime}-${formatTime(endTime)}`;
};
