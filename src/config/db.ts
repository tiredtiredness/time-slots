import Dexie, { type EntityTable } from 'dexie';
import type { TSlot } from '../types/slot.types';
import type { TDate } from '../types/date.types';
import type { TClient } from '../types/client.types';

const db = new Dexie('TimeSlots') as Dexie & {
  dates: EntityTable<TDate, 'id'>;
  slots: EntityTable<TSlot, 'id'>;
  clients: EntityTable<TClient, 'id'>;
};

// Schema declaration:
db.version(4).stores({
  dates: '++id, date, isOff',
  slots: '++id, date, clientId, startTime, endTime, isReserved',
  clients: '++id, firstName, lastName, phone',
});

export type { TSlot };
export { db };
