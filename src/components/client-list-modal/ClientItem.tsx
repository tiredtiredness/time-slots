import { Button } from '@heroui/button';
import type { TClient } from '../../types/client.types';
import { Pen } from 'lucide-react';

interface ClientItemProps {
  client: TClient;
  onEdit: () => void;
}

export const ClientItem = ({ client, onEdit }: ClientItemProps) => {
  return (
    <div className='flex items-center gap-2'>
      <div className='flex flex-col p-2 rounded-md grow'>
        <p className='font-medium'>
          {client.firstName} {client.lastName}
        </p>
        <p className='text-gray-500'>{client.phone}</p>
      </div>
      <Button onPress={onEdit} isIconOnly color='primary'>
        <Pen />
      </Button>
    </div>
  );
};
