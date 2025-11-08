import { Button, type PressEvent } from '@heroui/button';
import { Save, Trash2, Undo2 } from 'lucide-react';
import type { FormEvent } from 'react';

type EditButtonsProps = {
  onCancel: () => void;
  onDelete?: () => void;
  onSave?: (e: FormEvent<HTMLFormElement> | PressEvent) => void;
};

export const EditButtons = ({ onCancel, onDelete, onSave }: EditButtonsProps) => {
  return (
    <div className='flex gap-2'>
      <Button onPress={onCancel} isIconOnly color='default' size='md'>
        <Undo2 />
      </Button>
      <Button
        onPress={onDelete}
        type={onDelete ? undefined : 'reset'}
        isIconOnly
        color='danger'
        size='md'
      >
        <Trash2 />
      </Button>

      <Button onPress={onSave} type={onDelete ? undefined : 'submit'} isIconOnly color='primary'>
        <Save />
      </Button>
    </div>
  );
};
