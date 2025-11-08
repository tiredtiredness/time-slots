import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../config/db';

export const useSlotsWithClients = (date: Date | undefined, deps: unknown[]) => {
  const slots = useLiveQuery(async () => {
    const daySlots = await db.slots
      .where('date')
      .equals(date?.toISOString() ?? '')
      .toArray();

    const clientIds = daySlots
      .map(slot => slot.clientId)
      .filter((id): id is number => id !== undefined);

    const clients =
      clientIds.length > 0 ? await db.clients.where('id').anyOf(clientIds).toArray() : [];

    const clientMap = new Map(clients.map(client => [client.id, client]));

    return daySlots.map(slot => ({
      ...slot,
      client: slot.clientId ? clientMap.get(slot.clientId) : undefined,
    }));
  }, deps);

  return slots;
};
