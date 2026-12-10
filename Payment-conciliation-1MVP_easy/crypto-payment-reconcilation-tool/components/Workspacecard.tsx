
'use client';

import React,{ useState , useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ReadableDateFormat } from '@/lib/date.utils';
import usePopClose from '@/hooks/usePopClose';
import { motion } from 'framer-motion';
import { Activity, CalendarClock, FolderOpenIcon , Pencil, Copy, Archive, MoreHorizontalIcon, Trash2Icon, Pin, RefreshCw, ShieldCheck } from 'lucide-react';
import { WorkspaceStatus , WorkspaceCardProps  } from '@/types/workspace.type';
import { PopOptionTypes } from '@/types/option.type';
import { toast } from 'react-toastify';


const statusStyles: Record<WorkspaceStatus, string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  INACTIVE: 'bg-amber-50 text-amber-700 border-amber-200',
  SUSPENDED: 'bg-gray-100 text-gray-600 border-gray-200',
  DELETED: 'bg-red-100 text-red-600 border-red-200'
};


export default function WorkspaceCard({ id, name, iconimg, description, status, memberCount, members = [], createdAt, metrics = [] }: WorkspaceCardProps) {
  const controlRef = useRef<HTMLDivElement>(null);
  const visibleMembers = members.slice(0,3); // showing there avatar...
  const remainingMembers = Math.max(memberCount - visibleMembers.length,0); // other members...
  const [copied, setcopied] = useState<boolean>(false);
  const [Archived, setArchived] = useState<boolean>(false);
  const [Default, setDefault] = useState<boolean>(false);
  const [OpenOptions, setOpenOptions] = useState<boolean>(false);

  async function CopyId() {
    
  }

  async function HandleArchiveToggle() {
    
  }

  async function HandleViewDetails() {
    
  }

  async function HandleDeleteWallet() {
    
  }

  async function HandleEditWorkspace() {
    
  }

  async function HandleSetDefault() {
    
  }

  async function HandleRefreshBalance() {
    
  }

  async function HandleManagePermissions() {
    
  }
  const ControlOptions: PopOptionTypes[] = [
    {
      icon: <Pencil size={18} />,
      label: 'Edit workspace',
      value: 'edit',
      onhandle:HandleEditWorkspace
    },
    {
      icon: <Copy size={18} />,
      label: copied ? "Workspace Id copied" : "Copy workspace Id",
      value: "copy",
      onhandle: CopyId,
    },
    {
      icon: <Pin size={18} />,
      label: "Set as default workspace",
      value: "default",
      onhandle: HandleSetDefault,
    },
    {
      icon: <RefreshCw size={18} />,
      label: "Refresh workspace",
      value: "refresh",
      onhandle: HandleRefreshBalance,
    },
    {
      icon: <ShieldCheck size={18} />,
      label: "workspace settings",
      value: "permissions",
      onhandle: HandleManagePermissions,
    },
    {
      icon: <Archive size={18} />,
      label: Archived ? "Remove archive workspace" : "Archive workspace",
      value: "archive",
      onhandle: HandleArchiveToggle,
    },
    {
      icon: <FolderOpenIcon size={18} />,
      label: "Open workspace",
      value: "open",
      onhandle: HandleViewDetails,
    },
    {
      icon: <Trash2Icon size={18} />,
      label: "Delete workspace",
      value: "delete",
      onhandle: HandleDeleteWallet,
    },
  ];

  const formattedDate = ReadableDateFormat(createdAt); // redale date formating...

  // function for opening workspace...
  function handleOpenWorkSpace() {

  }

  // function for copying workspaceid...
  function handleWspIdCopy() {
    window.navigator.clipboard.writeText(id)
    .then(() => toast.success(`WorkspaceId ${id} copied !`))
    .catch((err) => toast.error('Failed to copy !',err))
  }

  usePopClose(OpenOptions,setOpenOptions,controlRef) 

  return (
    <article className="group w-full max-w-fit rounded-2xl border border-gray-200 bg-white font-rubik shadow-lg transition-all duration-200 ease-out hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-gray-200/60"
    >
      {/* HEADER */}
      <div className="flex items-start gap-4 px-5 pt-5">
        {/* WORKSPACE ICON */}
        <div
          className="flex size-15 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-linear-to-br from-blue-100 to-indigo-50 text-blue-700"
        >
          <img src={iconimg} width={60} height={60} alt='wsp-icon' className='size-full object-cover rounded-full'/>
        </div>

        {/* WORKSPACE DETAILS */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="truncate text-lg font-semibold tracking-tight text-gray-900" >{name}</h3>
            <div 
             onClick={() => handleWspIdCopy() }
             className='flex items-center border border-white py-1.5 px-2.5 rounded-full justify-center text-xs gap-1.5 cursor-pointer transition-colors duration-200 text-gray-500 hover:border hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'>
                <span>{id}</span>
                <Copy size={15} />
            </div>
            {/* STATUS */}
            <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles[status]}`}>
              <span className={` size-1.5 rounded-full ${status === 'ACTIVE' ? 'bg-emerald-500' : status === 'INACTIVE' ? 'bg-amber-500': status === 'SUSPENDED' ? 'bg-gray-400' : 'bg-red-600' } `} />
              {status}
            </span>
          </div>
          <p className="mt-1.5 text-[13px] leading-5 text-gray-500">{description}</p>
        </div>

        {/* ACTION MENU */}
        <div className='relative'>
          <button
            type="button"
            onClick={() => setOpenOptions(true)}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl cursor-pointer text-gray-400 hover:bg-gray-100 hover:text-gray-800"
          >
            <MoreHorizontalIcon size={19} />
          </button>
            {OpenOptions && (
              <motion.div ref={controlRef} 
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.96, y: -5 }}
                transition={{ type: 'spring', stiffness:400, damping: 28 }}
                style={{ transformOrigin: 'top right' }}
                className='absolute border border-gray-200 bg-white shadow-lg top-0 right-0 flex flex-col items-center p-2 rounded-xl h-fit w-60 max-w-70'>
                {ControlOptions.map((control,index) => (
                  <motion.div key={index} 
                   initial={{ opacity: 0, x: 6 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ duration: 0.18, delay: index * 0.035, ease: 'easeOut' }}
                   className={`flex items-center gap-2 text-sm p-2 rounded-xl hover:bg-gray-50 cursor-pointer justify-start w-full ${control.value === 'delete' && 'text-red-500 transition hover:bg-red-100' }`} >
                    <span>{control.icon}</span>
                    <span>{control.label}</span>
                  </motion.div>
                ))}
               </motion.div>
            )}
         </div>
      </div>

      {/* STATISTICS */}
      {metrics.length > 0 && (
        <div className="mx-3 mt-5 grid grid-cols-2 gap-1 rounded-xl border-y border-gray-100 p-2 sm:grid-cols-4">
          {metrics.slice(0, 4).map((metric, index) => {
            const Icon = metric.icon ?? Activity ;
            return (
              <div key={index} className='min-w-0 p-2 rounded-xl'>
                <div className="mb-2 flex items-center gap-1.5 text-gray-400">
                  <Icon size={20} strokeWidth={1.8} />
                  <span className="truncate text-xs">{metric.label}</span>
                </div>
                <p className="truncate text-lg font-semibold tracking-tight text-gray-900 tabular-nums">{metric.value}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* FOOTER / METADATA */}
      <div className="flex flex-col gap-4 m-2 p-1 rounded-xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-xl p-1 min-w-0 flex-wrap items-center gap-2">
          {/* MEMBERS */}
          <div className="flex rounded-xl items-center gap-1.5 py-1 px-2">
            <div className="flex rounded-xl items-center -space-x-2">
              {visibleMembers.map((member) => (
                <Link 
                  key={member.userid} 
                  href={`/profile/@${member.username}`}
                  className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-xs font-semibold text-blue-700"
                >
                  <Image 
                    src={member.avatar} 
                    width={32} 
                    height={32} 
                    className="size-full rounded-full object-cover" alt={`avatar-${member.username}`} 
                  />
                </Link>
              ))}
              {remainingMembers > 0 && (
                <div
                  className="flex size-10 items-center justify-center font-semibold rounded-full border-2 border-white bg-gray-100 text-xs font-semiboldtext-gray-600"
                  title={`${remainingMembers} additional members`}
                >
                  +{remainingMembers}
                </div>
              )}
            </div>

            <span className="whitespace-nowrap text-xs text-gray-500">
              {Math.max(memberCount,0)} {memberCount === 1 ? 'member' : 'members'}
            </span>
          </div>

          {/* CREATED DATE */}
          {formattedDate && (
            <div className="flex items-center gap-1.5 text-gray-400">
              <CalendarClock size={15} />
              <span className="whitespace-nowrap text-xs">
                Created {formattedDate}
              </span>
            </div>
          )}
        </div>

        {/* OPEN WORKSPACE */}
        <button
          type="button"
          onClick={() => handleOpenWorkSpace()}
          className="inline-flex cursor-pointer shrink-0 items-center justify-center gap-2 rounded-full bg-blue-50 px-3.5 py-2.5 text-xs font-semibold text-blue-700 transition-all duration-200 hover:bg-blue-100"
        >
          <span>Open</span>
          <FolderOpenIcon size={18} strokeWidth={2} />
        </button>
      </div>
    </article>
  );
}
