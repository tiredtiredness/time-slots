import { TimeInput } from '@heroui/date-input';
import { Autocomplete, AutocompleteItem, Form } from '@heroui/react';
import { parseAbsoluteToLocal } from '@internationalized/date';
import { EditButtons } from './EditButtons';
import { db, type TSlot } from '../../config/db';
import { useLiveQuery } from 'dexie-react-hooks';
import type { TSlotWithDates } from '../../types/slot.types';

interface EditSlotItemFormProps {
  slot: TSlot;
  editingSlot: TSlotWithDates;
  setEditingSlot: React.Dispatch<React.SetStateAction<TSlotWithDates | null>>;
}

export const EditSlotItemForm = ({ slot, editingSlot, setEditingSlot }: EditSlotItemFormProps) => {
  const clients = useLiveQuery(() => db.clients.toArray());

  const deleteSlot = async (id: number) => {
    try {
      await db.slots.delete(id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveSlot = async () => {
    if (!editingSlot) return;
    await updateSlot(editingSlot);
    setEditingSlot(null);
  };

  const updateSlot = async (slot: TSlotWithDates) => {
    try {
      await db.slots.update(slot.id, {
        startTime: slot.startTime instanceof Date ? slot.startTime.toISOString() : slot.startTime,
        endTime: slot.endTime instanceof Date ? slot.endTime.toISOString() : slot.endTime,
        clientId: slot.clientId,
      });
    } catch (error) {
      console.error('Ошибка при обновлении слота:', error);
    }
  };

  return (
    <Form>
      <div className='flex flex-col gap-2'>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <TimeInput
              label={<span className='text-xs '>Начало</span>}
              classNames={{ base: 'w-fit' }}
              name='startTime'
              defaultValue={parseAbsoluteToLocal(slot.startTime)}
              hourCycle={24}
              onChange={value => {
                if (value) {
                  setEditingSlot((prev: TSlotWithDates | null) => ({
                    ...(prev || slot),
                    startTime: value.toDate(),
                  }));
                }
              }}
              hideTimeZone
            />
            {slot.endTime && (
              <>
                <TimeInput
                  label={<span className='text-xs '>Конец</span>}
                  classNames={{ base: 'w-fit' }}
                  name='endTime'
                  defaultValue={parseAbsoluteToLocal(slot.endTime)}
                  hourCycle={24}
                  onChange={value => {
                    if (value) {
                      setEditingSlot((prev: TSlotWithDates | null) => ({
                        ...(prev || slot),
                        endTime: value.toDate(),
                      }));
                    }
                  }}
                  hideTimeZone
                />
              </>
            )}
          </div>
          <Autocomplete
            label='Клиент'
            defaultItems={clients || []}
            listboxProps={{ emptyContent: 'Нет клиентов' }}
            selectedKey={editingSlot?.clientId ?? undefined}
            inputValue={(() => {
              const c = clients?.find(c => c.id === editingSlot?.clientId);
              return c ? `${c.firstName || ''} ${c.lastName || ''}`.trim() : '';
            })()}
            onSelectionChange={key => {
              const selectedClient = clients?.find(c => c.id === Number(key));
              setEditingSlot((prev: TSlotWithDates | null) => ({
                ...(prev || slot),
                clientId: Number(key),
                client: selectedClient,
              }));
            }}
            onClear={() =>
              setEditingSlot(prev => ({
                ...(prev || slot),
                clientId: undefined,
                client: undefined,
              }))
            }
            placeholder='Выберите клиента'
          >
            {client => (
              <AutocompleteItem
                key={client.id}
                description={client.phone}
                textValue={`${client.firstName || ''} ${client.lastName || ''}`.trim()}
              >
                {client.firstName} {client.lastName}
              </AutocompleteItem>
            )}
          </Autocomplete>
        </div>

        <EditButtons
          onCancel={() => setEditingSlot(null)}
          onDelete={() => deleteSlot(slot.id)}
          onSave={handleSaveSlot}
        />
      </div>
    </Form>
  );
};
