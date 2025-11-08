import { Button } from '@heroui/button';
import { formatSlotTime } from '../../utils/formatSlotTime';
import type { TSlot } from '../../types/slot.types';
import { Pen } from 'lucide-react';

interface SlotItemProps {
  slot: TSlot;
  onEdit: () => void;
}

export const SlotItem = ({ slot, onEdit }: SlotItemProps) => {
  return (
    <div className='flex justify-between gap-2'>
      <div className='flex gap-2 p-2'>
        <p>{formatSlotTime(slot.startTime)}</p>
        <span>-</span>
        {slot?.endTime && <p>{formatSlotTime(slot.endTime)}</p>}
        <p>
          {slot.client?.firstName} {slot.client?.lastName}
        </p>
      </div>
      <Button onPress={onEdit} isIconOnly color='primary'>
        <Pen />
      </Button>
    </div>
  );
};
