import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../config/db";

export const useClients = () => {
  const clients = useLiveQuery(() => db.clients.toArray());

  return clients;
};
