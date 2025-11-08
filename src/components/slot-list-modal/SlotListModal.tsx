import { Modal, ModalBody, ModalContent, ModalHeader } from '@heroui/modal';
import type { TCalendarDay } from '../../types/calendarDay.types';
import { db } from '../../config/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { Button } from '@heroui/button';
import { useState } from 'react';
import { ListPlus } from 'lucide-react';
import { useSlotsWithClients } from '../../hooks/useSlotsWithClients';
import { SlotItem } from './SlotItem';
import { EditSlotItemForm } from './EditSlotItemForm';
import type { TSlotWithDates } from '../../types/slot.types';

interface SlotListModalProps {
  day: TCalendarDay;
  isOpen: boolean;
  onOpenChange: () => void;
  onAddSlot: () => void;
}

export const SlotListModal = ({ day, isOpen, onOpenChange, onAddSlot }: SlotListModalProps) => {
  const [editingSlot, setEditingSlot] = useState<TSlotWithDates | null>(null);

  const date = useLiveQuery(
    () => db.dates.where('date').equals(day.date.toISOString()).first(),
    [day]
  );
  const isDayOff = date?.isOff || false;

  const slots = useSlotsWithClients(day.date, [date, isDayOff]);

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement='center' scrollBehavior='outside'>
      <ModalContent>
        <ModalHeader>
          <span className='mr-1'>Расписание </span>
          <time dateTime={day.date.toISOString()} className='font-bold'>
            {day.date.toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'short',
              year: '2-digit',
            })}
          </time>
        </ModalHeader>
        <ModalBody>
          <div className='flex flex-col gap-6'>
            <Button onPress={onAddSlot} startContent={<ListPlus />}>
              Добавить слот
            </Button>
            {slots?.length == 0 ? (
              <p>На выбранный день нет записей</p>
            ) : (
              <ul className='flex flex-col gap-2'>
                {slots?.map(slot => {
                  const isEditing = editingSlot?.id === slot.id;
                  return (
                    <li key={slot.id}>
                      {isEditing ? (
                        <EditSlotItemForm
                          slot={slot}
                          editingSlot={editingSlot}
                          setEditingSlot={setEditingSlot}
                        />
                      ) : (
                        <SlotItem slot={slot} onEdit={() => setEditingSlot(slot)} />
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
