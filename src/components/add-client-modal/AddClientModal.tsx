import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal';
import { Button, Input } from '@heroui/react';
import { useState } from 'react';
import type { TClient } from '../../types/client.types';
import { db } from '../../config/db';

const defaultFormValues = { firstName: '', lastName: '', phone: '' };

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
}

export const AddClientModal = ({ isOpen, onClose, onOpenChange }: AddClientModalProps) => {
  const [form, setForm] = useState(defaultFormValues);

  const addClient = async ({ firstName, lastName, phone }: Omit<TClient, 'id'>) => {
    try {
      return await db.clients.add({ firstName, lastName, phone });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = () => {
    if (!form.firstName.trim()) return;
    const clientInfo: Omit<TClient, 'id'> = {
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
    };
    addClient(clientInfo).finally(() => setForm(defaultFormValues));
    onClose();
  };

  const handleReset = () => {
    setForm(defaultFormValues);
  };

  return (
    <Modal isOpen={isOpen} placement='center' onOpenChange={onOpenChange} size='xs'>
      <ModalContent>
        <ModalHeader>Добавить клиента</ModalHeader>
        <ModalBody>
          <div className='flex flex-col items-center gap-2'>
            <Input
              label='Имя'
              name='firstName'
              labelPlacement='outside-top'
              value={form.firstName}
              onValueChange={value => setForm({ ...form, firstName: value })}
              autoFocus
              isRequired
            />
            <Input
              label='Фамилия'
              name='lastName'
              labelPlacement='outside-top'
              value={form.lastName}
              onValueChange={value => setForm({ ...form, lastName: value })}
            />
            <Input
              label='Телефон'
              name='phone'
              labelPlacement='outside-top'
              value={form.phone}
              onValueChange={value => setForm({ ...form, phone: value })}
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color='danger' variant='flat' onPress={handleReset}>
            Очистить
          </Button>
          <Button color='primary' onPress={handleSubmit}>
            Добавить
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
