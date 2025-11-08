import { db, type TSlot } from '../../config/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { TimeInput } from '@heroui/date-input';
import { Button } from '@heroui/button';
import {
  Autocomplete,
  AutocompleteItem,
  Form,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
} from '@heroui/react';
import { useState, type FormEvent } from 'react';
import type { TCalendarDay } from '../../types/calendarDay.types';
import { useClients } from '../../hooks/useClients';

const timeToIso = (timeString: string, baseDateIso: string): string => {
  const [hours, minutes, seconds = 0] = timeString.split(':').map(Number);
  const date = new Date(baseDateIso);
  date.setHours(hours, minutes, seconds);
  return date.toISOString();
};

interface AddSlotModalProps {
  day: TCalendarDay;
  isOpen: boolean;
  onOpenChange: () => void;
}

export const AddSlotModal = ({ day, isOpen, onOpenChange }: AddSlotModalProps) => {
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);

  const date = useLiveQuery(
    () => db.dates.where('date').equals(day.date.toISOString()).first(),
    [day]
  );

  const isDayOff = date?.isOff || false;

  const addSlot = async ({ date, startTime, endTime, isReserved, clientId }: Omit<TSlot, 'id'>) => {
    try {
      await db.dates.add({ date, isOff: isDayOff });
      await db.slots.add({
        date,
        clientId,
        startTime: timeToIso(startTime, date),
        endTime: endTime && timeToIso(endTime, date),
        isReserved,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const startTime = formData.get('startTime')?.toString();
    const endTime = formData.get('endTime')?.toString();

    if (isDayOff || !startTime) return;

    const slotInfo: Omit<TSlot, 'id' | 'isReserved' | 'date'> = {
      startTime,
      endTime,
    };

    addSlot({
      date: day.date.toISOString(),
      ...slotInfo,
      isReserved: false,
      clientId: selectedClientId || undefined,
    });

    setSelectedClientId(null);
    onOpenChange();
  };

  const clients = useClients();

  return (
    <Modal
      className='border border-gray-200 shadow-none'
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement='center'
    >
      <ModalContent>
        <ModalHeader>Добавление на {day.date.toLocaleDateString('ru')}</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit} className='gap-6'>
            <div className='flex flex-col gap-2'>
              <div className='flex gap-2'>
                <TimeInput
                  label={'Начало'}
                  aria-required
                  name='startTime'
                  hourCycle={24}
                  classNames={{ inputWrapper: 'h-8 w-fit', base: 'w-fit' }}
                  labelPlacement='outside'
                />
                <TimeInput
                  label={'Конец'}
                  name='endTime'
                  hourCycle={24}
                  classNames={{ inputWrapper: 'h-8 w-fit', base: 'w-fit' }}
                  labelPlacement='outside'
                />
              </div>
              <Autocomplete
                label='Клиент, если известен'
                labelPlacement='outside-top'
                defaultItems={clients || []}
                placeholder='Выберите клиента'
                listboxProps={{ emptyContent: 'Нет клиентов' }}
                onSelectionChange={key => {
                  setSelectedClientId(key ? Number(key) : null);
                }}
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
            <div className='flex self-end gap-2'>
              <Button color='danger' variant='flat' type='reset'>
                Очистить
              </Button>
              <Button color='primary' type='submit' onPress={handleSubmit as unknown as () => void}>
                Добавить
              </Button>
            </div>
          </Form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
