import type { TClient } from './client.types';

export type TSlot = {
  id: number;
  date: string;
  clientId?: number;
  client?: TClient;
  startTime: string;
  endTime?: string;
  isReserved: boolean;
};

export type TSlotWithDates = Omit<TSlot, 'startTime' | 'endTime'> & {
  startTime: Date | string;
  endTime?: Date | string;
};
