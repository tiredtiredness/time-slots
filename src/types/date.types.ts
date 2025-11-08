import type { TSlot } from './slot.types';

export type TDate = {
  id: number;
  date: string;
  slots?: TSlot[];
  isOff: boolean;
};
