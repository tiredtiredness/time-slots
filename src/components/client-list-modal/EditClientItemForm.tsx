import { Button, Form, Input } from '@heroui/react';
import type { TClient } from '../../types/client.types';
import { Save, Trash2, Undo2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { db } from '../../config/db';

interface EditClientItemFormProps {
  client: TClient;
  editingClient: TClient;
  setEditingClient: React.Dispatch<TClient | null>;
}

export const EditClientItemForm = ({
  client,
  editingClient,
  setEditingClient,
}: EditClientItemFormProps) => {
  const handleEditClient = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const clientInfo: TClient = {
      id: editingClient!.id,
      firstName: formData.get('firstName')?.toString(),
      lastName: formData.get('lastName')?.toString(),
      phone: formData.get('phone')?.toString(),
    };

    updateClient(clientInfo);
    setEditingClient(null);
  };

  const updateClient = async ({ id, firstName, lastName, phone }: TClient) => {
    try {
      return await db.clients.update(id, { firstName, lastName, phone });
    } catch (error) {
      console.error(error);
    }
  };

  const deleteClient = async (id: number) => {
    try {
      return await db.clients.delete(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Form className='w-full' onSubmit={handleEditClient}>
      <Input
        label='Имя'
        name='firstName'
        labelPlacement='outside-top'
        defaultValue={client.firstName}
        isRequired
      />
      <Input
        label='Фамилия'
        name='lastName'
        labelPlacement='outside-top'
        defaultValue={client.lastName}
      />
      <Input
        label='Телефон'
        name='phone'
        labelPlacement='outside-top'
        defaultValue={client.phone}
      />
      <div className='flex justify-between w-full mt-4'>
        <Button onPress={() => setEditingClient(null)} color='default' size='md'>
          <Undo2 />
        </Button>
        <Button onPress={() => deleteClient(client.id)} color='danger' size='md'>
          <Trash2 />
        </Button>
        <Button type='submit' color='primary'>
          <Save />
        </Button>
      </div>
    </Form>
  );
};
