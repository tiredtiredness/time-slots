import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../config/db';

export const useMonthSlotsWithClients = (year: number, month: number) => {
  return useLiveQuery(async () => {
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);

    const monthSlots = await db.slots
      .filter(slot => {
        const slotDate = new Date(slot.date);
        return slotDate >= monthStart && slotDate <= monthEnd;
      })
      .toArray();

    const clientIds = monthSlots
      .map(slot => slot.clientId)
      .filter((id): id is number => id !== undefined);

    const clients =
      clientIds.length > 0 ? await db.clients.where('id').anyOf(clientIds).toArray() : [];

    const clientMap = new Map(clients.map(client => [client.id, client]));

    return monthSlots.map(slot => ({
      ...slot,
      client: slot.clientId ? clientMap.get(slot.clientId) : undefined,
    }));
  }, [year, month]);
};
