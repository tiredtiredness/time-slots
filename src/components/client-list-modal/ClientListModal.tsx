import { Modal, ModalBody, ModalContent, ModalHeader } from '@heroui/modal';
import { Button } from '@heroui/react';
import { useState } from 'react';
import type { TClient } from '../../types/client.types';
import { UserPlus } from 'lucide-react';
import { useClients } from '../../hooks/useClients';
import { EditClientItemForm } from './EditClientItemForm';
import { ClientItem } from './ClientItem';

interface ClientListModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  onAddClient: () => void;
}

export const ClientListModal = ({ isOpen, onOpenChange, onAddClient }: ClientListModalProps) => {
  const [editingClient, setEditingClient] = useState<TClient | null>(null);

  const clients = useClients();

  return (
    <Modal isOpen={isOpen} placement='center' onOpenChange={onOpenChange} size='xs'>
      <ModalContent>
        <ModalHeader>Список клиентов</ModalHeader>
        <ModalBody>
          <Button onPress={onAddClient} startContent={<UserPlus />}>
            Добавить клиента
          </Button>
          {clients?.length == 0 ? (
            <p>Клиенты не добавлены.</p>
          ) : (
            <ul className='flex flex-col gap-2'>
              {clients?.map(client => {
                const isEditing = editingClient?.id === client.id;

                return (
                  <li key={client.id}>
                    <div className='items-center gap-2 '>
                      {!isEditing ? (
                        <ClientItem client={client} onEdit={() => setEditingClient(client)} />
                      ) : (
                        <EditClientItemForm
                          client={client}
                          editingClient={editingClient}
                          setEditingClient={setEditingClient}
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
