'use client'

import React,{ useState , useEffect } from 'react'
import { ChartNoAxesCombinedIcon } from 'lucide-react'
import { TimeDurationType } from '@/types/time.type'
import Optioncard from './Optioncard';

export function WorkspaceOverview () {


const TimeDuration: { label: string; value: TimeDurationType }[] = [
  { label: 'Last 24 Hours', value: 'LAST_24_HOURS' },
  { label: 'Last 7 Days', value: 'LAST_7_DAYS' },
  { label: 'Last 30 Days', value: 'LAST_30_DAYS' },
  { label: 'Last 90 Days', value: 'LAST_90_DAYS' },
  { label: 'Last 6 Months', value: 'LAST_6_MONTHS' },
  { label: 'Last 12 Months', value: 'LAST_12_MONTHS' },
  { label: 'All Time', value: 'ALL_TIME' },
];

const [Loading, setLoading] = useState<boolean>(false);
const [ActiveDuration, setActiveDuration]  = useState({ label: 'Last 30 Days', value: 'LAST_30_DAYS' });

useEffect(() => {


}, [ActiveDuration])


  return (
    <div className='rounded-xl flex-2 flex flex-col gap-2 h-full p-2'>
        <header className='flex items-center justify-between rounded-xl px-1 mx-3'>
          <div className='flex items-center justify-center gap-4'>
            <ChartNoAxesCombinedIcon size={30} />
            <span className='font-bold text-lg md:text-xl'>Workspace Overview</span>
          </div>
          <div>
            <Optioncard onChange={(td) =>  setActiveDuration(td)} options={TimeDuration} selectedValue={ActiveDuration} placeholder='Select Preferable Duration' />
          </div>
        </header>
        <main className='rounded-xl flex flex-col gap-2 flex-auto'>
            <div className='border border-black flex-1 rounded-xl'></div>
            <div className='border border-black flex-1 rounded-xl'></div>
        </main>
    </div>
  )
}

