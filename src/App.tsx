import { Button } from '@heroui/button';
import { Calendar } from './components/calendar/Calendar';
import { Grid, List, Users } from 'lucide-react';
import { useState } from 'react';
import { AddClientModal } from './components/add-client-modal/AddClientModal';
import { ClientListModal } from './components/client-list-modal/ClientListModal';
import { Tab, Tabs } from '@heroui/react';

export const App = () => {
  const [isAddingClient, setIsAddingClient] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [mode, setMode] = useState<'calendar' | 'list'>('calendar');

  return (
    <div className='flex flex-col items-center min-h-full'>
      <Calendar mode={mode} />
      <ClientListModal
        isOpen={isClientModalOpen && !isAddingClient}
        onOpenChange={() => setIsClientModalOpen(!isClientModalOpen)}
        onAddClient={() => setIsAddingClient(true)}
      />
      <AddClientModal
        isOpen={isAddingClient}
        onClose={() => setIsAddingClient(false)}
        onOpenChange={() => setIsAddingClient(!isAddingClient)}
      />

      <div className='fixed flex gap-2 -translate-x-1/2 bottom-6 left-1/2'>
        <Tabs
          selectedKey={mode}
          onSelectionChange={key => setMode(key as 'calendar' | 'list')}
          color='primary'
          variant='bordered'
          size='sm'
        >
          <Tab key='calendar' title={<Grid />} />
          <Tab key='list' title={<List />} />
        </Tabs>
        <Button onPress={() => setIsClientModalOpen(true)} variant='bordered' color='primary'>
          <Users />
        </Button>
      </div>
    </div>
  );
};
