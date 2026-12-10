'use client'

import { useState , useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CustomImageType } from '@/types/customicon.type';
import ReactTooltip from '@/components/Tooltip';
import { WorkspaceOverview } from '@/components/wspoverview';
import { WorkspaceCardProps , WorkspaceSortType } from '@/types/workspace.type';
import { Wallet, ArrowLeftRight, FileText, ShieldCheck, BlocksIcon, Search, Grid2X2, Grid3X3, Grid3x2, PlusCircleIcon, ArrowRightCircleIcon, FolderPlusIcon, UserRoundCheck } from 'lucide-react';
import Wspteams from '@/public/images/wspteams.png';
import Phantom from '@/public/images/phantom-logo.png';
import Tangem from '@/public/images/tangem-logo.png';
import Metamask from '@/public/images/metamask-logo.png';
import Ethereum from '@/public/images/ethereum.png';
import Bitcoin from '@/public/images/bitcoin.png';
import Tether from '@/public/images/tether.png';
import WorkspaceCard from '@/components/Workspacecard';
import { useSearchParams } from 'next/navigation';
import Optioncard from '@/components/Optioncard';
import { keyValuePair } from '@/types/keyvalue.type';
import WorkspaceLoader from '@/components/Wsploader';
import WalletCard from '@/components/walletcard';

export function WorkspacesUI() {
const SortOptions : { label:string , value:WorkspaceSortType }[] = [
  { label: 'Recently Updated', value: 'RECENTLY_UPDATED' },
  { label: 'Newest First', value: 'NEWEST_FIRST' },
  { label: 'Oldest First', value: 'OLDEST_FIRST' },
  { label: 'Name (A–Z)', value: 'NAME_ASC' },
  { label: 'Name (Z–A)', value: 'NAME_DESC' },
  { label: 'Most Members', value: 'MOST_MEMBERS' },
  { label: 'Most Transactions', value: 'MOST_TRANSACTION' },
]
const [Workspaces, setWorkspaces] = useState<WorkspaceCardProps[]>([
  {
    id: 'ws_001',
    name: 'AlpheNex',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=AlpheNex',
    description: 'Main workspace for managing business payments, transactions, and financial reconciliation.',
    status: 'ACTIVE',
    memberCount: 5,
    members: [
      { userid: '1', username: 'amritanshraii', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
      { userid: '2', username: 'johnsmith', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
      { userid: '3', username: 'wilsonsara', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }
    ],
    createdAt: '2026-11-12T10:00:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹2.4L', icon: Wallet },
      { label: 'Transactions', value: '1.2K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '48', icon: FileText },
      { label: 'Reconciled', value: '99.8%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_002',
    name: 'Nova Commerce',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=Nova%20Commerce',
    description: 'Centralized payment operations and order settlements for an expanding e-commerce business.',
    status: 'ACTIVE',
    memberCount: 8,
    members: [
      { userid: '4', username: 'alexmorgan', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
      { userid: '5', username: 'emilyrose', avatar: 'https://randomuser.me/api/portraits/women/28.jpg' },
      { userid: '6', username: 'daniellee', avatar: 'https://randomuser.me/api/portraits/men/18.jpg' }
    ],
    createdAt: '2026-10-28T09:30:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹8.6L', icon: Wallet },
      { label: 'Transactions', value: '3.8K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '126', icon: FileText },
      { label: 'Reconciled', value: '98.4%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_003',
    name: 'Pixel Ventures',
    iconimg:'https://api.dicebear.com/9.x/initials/svg?seed=Pixel%20Ventures',
    description: 'Financial workspace for tracking client payments, project expenses, and recurring revenue.',
    status: 'ACTIVE',
    memberCount: 4,
    members: [
      { userid: '7', username: 'oliverjames', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
      { userid: '8', username: 'sophiaturner', avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
      { userid: '9', username: 'ethanbrown', avatar: 'https://randomuser.me/api/portraits/men/67.jpg' }
    ],
    createdAt: '2026-10-15T14:20:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹4.2L', icon: Wallet },
      { label: 'Transactions', value: '856', icon: ArrowLeftRight },
      { label: 'Invoices', value: '72', icon: FileText },
      { label: 'Reconciled', value: '97.6%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_004',
    name: 'Quantum Finance',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=Quantum%20Finance',
    description: 'Dedicated workspace for financial analytics, payment verification, and settlement management.',
    status: 'ACTIVE',
    memberCount: 12,
    members: [
      { userid: '10', username: 'michaelchen', avatar: 'https://randomuser.me/api/portraits/men/41.jpg' },
      { userid: '11', username: 'oliviawhite', avatar: 'https://randomuser.me/api/portraits/women/35.jpg' },
      { userid: '12', username: 'noahwilson', avatar: 'https://randomuser.me/api/portraits/men/29.jpg' }
    ],
    createdAt: '2026-09-22T11:45:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹18.5L', icon: Wallet },
      { label: 'Transactions', value: '9.4K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '340', icon: FileText },
      { label: 'Reconciled', value: '99.2%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_005',
    name: 'CryptoFlow',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=CryptoFlow',
    description: 'Manage digital asset payments, blockchain transaction records, and crypto payment reconciliation.',
    status: 'ACTIVE',
    memberCount: 6,
    members: [
      { userid: '13', username: 'lucasmiller', avatar: 'https://randomuser.me/api/portraits/men/76.jpg' },
      { userid: '14', username: 'avaanderson', avatar: 'https://randomuser.me/api/portraits/women/49.jpg' },
      { userid: '15', username: 'jackthomas', avatar: 'https://randomuser.me/api/portraits/men/15.jpg' }
    ],
    createdAt: '2026-09-10T08:15:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹12.8L', icon: Wallet },
      { label: 'Transactions', value: '2.6K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '94', icon: FileText },
      { label: 'Reconciled', value: '96.8%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_006',
    name: 'Meridian Studios',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=Meridian%20Studios',
    description: 'Payment management and financial reporting for creative projects and international clients.',
    status: 'INACTIVE',
    memberCount: 3,
    members: [
      { userid: '16', username: 'charlottegreen', avatar: 'https://randomuser.me/api/portraits/women/65.jpg' },
      { userid: '17', username: 'benjaminclark', avatar: 'https://randomuser.me/api/portraits/men/83.jpg' },
      { userid: '18', username: 'isabellamartin', avatar: 'https://randomuser.me/api/portraits/women/19.jpg' }
    ],
    createdAt: '2026-12-01T12:30:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹0', icon: Wallet },
      { label: 'Transactions', value: '0', icon: ArrowLeftRight },
      { label: 'Invoices', value: '0', icon: FileText },
      { label: 'Reconciled', value: '0%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_007',
    name: 'Apex Technologies',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=Apex%20Technologies',
    description: 'Enterprise workspace for managing vendor settlements, operational expenses, and financial workflows.',
    status: 'ACTIVE',
    memberCount: 15,
    members: [
      { userid: '19', username: 'williamjones', avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
      { userid: '20', username: 'gracehall', avatar: 'https://randomuser.me/api/portraits/women/31.jpg' },
      { userid: '21', username: 'henryadams', avatar: 'https://randomuser.me/api/portraits/men/61.jpg' }
    ],
    createdAt: '2026-08-05T16:00:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹32.7L', icon: Wallet },
      { label: 'Transactions', value: '14.2K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '582', icon: FileText },
      { label: 'Reconciled', value: '99.5%', icon: ShieldCheck },
    ]
  },
  {
    id: 'ws_008',
    name: 'Urban Retail',
    iconimg: 'https://api.dicebear.com/9.x/initials/svg?seed=Urban%20Retail',
    description: 'A unified workspace for retail payment tracking, daily sales reconciliation, and invoice management.',
    status: 'SUSPENDED',
    memberCount: 2,
    members: [
      { userid: '22', username: 'matthewking', avatar: 'https://randomuser.me/api/portraits/men/90.jpg' },
      { userid: '23', username: 'ellabrooks', avatar: 'https://randomuser.me/api/portraits/women/72.jpg' }
    ],
    createdAt: '2026-07-18T13:10:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹6.1L', icon: Wallet },
      { label: 'Transactions', value: '1.9K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '158', icon: FileText },
      { label: 'Reconciled', value: '94.3%', icon: ShieldCheck },
    ]
  }
]);

const WspIcons:CustomImageType[] = [
  {
    name:'Tangem',
    staticimg:Tangem
  },
  {
    name:'Workspace-teams',
    staticimg:Wspteams
  },
  {
    name:'Phantom',
    staticimg:Phantom
  },
  {
    name:'Metamask',
    staticimg:Metamask
  }
]

const Tabs:keyValuePair[] = [
  {
    label:'ALL',
    value:'all'
  },
  {
    label:'ACTIVE',
    value:'active'
  },
  {
    label:'INACTIVE',
    value:'inactive'
  },
  {
    label:'SUSPENDED',
    value:'suspended'
  }
] 

const size:number = 6 ;
const [Page, setPage] = useState<number>(1); 
const searchParams = useSearchParams() ; // initializing search params hook... 
const [DisplayTerm,setDisplayTerm] = useState<'self-created' | 'member-in'>('self-created');
const [hasMore, sethasMore] = useState<boolean>(true);
const [Loading, setLoading] = useState<boolean>(false);
const [SearchQuery, setSearchQuery] = useState<string>('');
const [ActiveTab, setActiveTab] = useState<keyValuePair>({ label:'ALL', value:'all' });
const [ActiveSort, setActiveSort] = useState({ label: 'Recently Updated', value: 'RECENTLY_UPDATED' });


// function fethcing workspaces...
async function FetchingWorkspaces() {
  if (searchParams.get('status')) {
    
  }

}

// useeffect for fethcing workspaces...
useEffect(() => {
  FetchingWorkspaces();

}, [Page,DisplayTerm])


  return (
    <div className='TOPCONTAINER font-rubik flex flex-col gap-6 p-1 m-1 rounded-lg'>
      <WalletCard
        name="Personal Wallet"
        status="ACTIVE"
        address="0x84A7...9F2e"
        balance="$12,428.50"
        network="Ethereum Mainnet"
        transactionCount={128}
        isArchived={true}
        isDefault={true}
        assets={[
          {
            name: "Ethereum",
            symbol: "ETH",
            icon:Ethereum,
            amount: "0.842",
            value: "$2,724.32",
            change: "+8.4%",
          },
          {
            name: "Tether",
            symbol: "USDT",
            icon:Tether,
            amount: "1,200",
            value: "$1,200.00",
            change: "+0.1%",
          },
          {
            name: "Bitcoin",
            symbol: "BTC",
            icon:Bitcoin,
            amount: "0.021",
            value: "$1,245.18",
            change: "+6.7%",
          },
        ]}
      />
      <header className='HEADERCARD h-fit rounded-xl mx-2 p-3 flex flex-col-reverse md:flex-row gap-1 items-start justify-center lg:items-center lg:justify-center bg-linear-to-tr from-zinc-200/20 via-zinc-50 to-white'>
        <div className='flex-2 flex flex-col items-start gap-2 h-full rounded-xl p-3'>
          <div className='bg-white flex items-center justify-between font-semibold w-fit py-2 px-3 gap-3 text-sm rounded-full'>
            <BlocksIcon size={20} strokeWidth={2.5} />
            <span className='tracking-tight'>Your workspaces</span>
          </div>
          <div className='text-4xl font-bold tracking-wide'>Your Workspaces</div>
          <p className='text-sm text-gray-500 w-full max-w-xl'>
            Manage all your workspaces from one centralized platform. Create dedicated environments for your businesses, projects, and teams. Organize members, connected wallets, payment activities, and financial operations while maintaining complete control over every workspace
          </p>
        </div>
        <div className='flex-1 flex items-center justify-end rounded-xl p-3'>
          <div className='md:grid md:grid-cols-2 flex lg:flex rounded-full shrink-0 p-2 gap-3'>
            {WspIcons.map((icon, index) => (
             <motion.span
              key={index}
              initial={{ opacity:0 }}
              animate={{ opacity:1 , scale:[ 1, 1.1, 1.2 , 1.3 , 1.2 , 1.1 , 1 ] , y:[2 , 4 , 6 , 8 , 6 , 4 , 2] , rotate: [0, 3, -2, 2, -1, 0] }}
              transition={{ duration: 4 + index * 1.2, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: index * 0.5 }}
              className="rounded-full p-1"
             >
              <Image src={icon.staticimg} alt={icon.name} width={50} height={50} />
             </motion.span>
            ))}
          </div>
          <span className='rounded-full shrink-0 overflow-hidden'>
            <Image src='/images/workspacegif.gif' width={150} height={180} alt='workspace-animation' />
          </span>
        </div>
      </header>
      <section className='flex flex-col w-full lg:flex-row lg:items-center justify-start gap-2 rounded-xl mx-2 p-2' >
        <div className='relative border-2 border-gray-400 overflow-hidden border-dashed rounded-xl h-full flex-1 flex flex-col items-center justify-center gap-3 py-6 px-3'>
          <div className='flex flex-col items-center justify-center rounded-xl'>
            <div className='w-fit rounded-full flex md:flex-col flex-row items-center justify-center gap-2 p-2
            '>
              <motion.span 
               animate={{ scale:[1,1.02,1.04,1.06,1.04,1.02,1] }}
               transition={{ duration: 1 , repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 0.2 }}
               className='rounded-full group-hover:animate-none p-1.5'>
                <PlusCircleIcon size={40} />
              </motion.span>
              <span className='font-bold text-lg md:text-xl'>Create New Workspace</span>
            </div>
            <p className='text-sm text-gray-500 rounded-xl text-center p-1 mx-3 max-w-sm'>Start a new workspace for a new project , client or business unit...</p>
          </div>
          <button type="button" className='bg-black cursor-pointer shadow-md text-sm hover:shadow-xl transition-all duration-200 hover:scale-103 text-white w-fit rounded-full flex py-2 px-4 gap-2 items-center justify-center'>
            <span>Create Workspace</span>
            <span><ArrowRightCircleIcon size={20} /></span>
          </button>
         <div className='border -z-10 border-gray-200 shadow-md bg-linear-to-tr from-gray-300 via-gray-100 to-white rounded-full absolute -bottom-6 -left-6 size-35'/>
         <div className='border -z-10 border-gray-200 shadow-md bg-linear-to-tr from-gray-300 via-gray-100 to-white rounded-full absolute -bottom-15 -left-15 size-35'/>
         <div className='border -z-10 border-gray-200 shadow-md bg-linear-to-tr from-white via-gray-100 to-gray-300 rounded-full absolute -top-10 -right-10 size-35'/>
        </div>
        <WorkspaceOverview />
      </section>
      <main className='MAINSECTION flex flex-col gap-2 rounded-xl p-1'>
        <nav className='flex flex-col lg:flex-row w-full gap-2 items-center rounded-full p-1'>
          <ul className='relative lg:flex-1 w-full min-w-0 rounded-full group p-1 flex items-center justify-start'>
            <Search size={20} strokeWidth={1.8} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-500" />
            <input
              value={SearchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your desired workspace..."
              autoComplete="off"
              className="h-12 w-full rounded-full border border-gray-200 bg-gray-100/50 pl-11 pr-4 text-sm placeholder:text-xs text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 hover:border-gray-300 hover:bg-white focus:border-gray-500 focus:bg-white focus:ring-3 focus:ring-gray-500/10"
            />
          </ul>
          <ul className='lg:flex-1 w-full border-none rounded-full flex items-center justify-evenly gap-1 text-xs p-1'>
           {Tabs.map((tab,idx) => (
            <Link
             key={idx}
             href={`/dashboard/workspaces?status=${tab.value}`} 
             onClick={() => setActiveTab(tab)}
             className={`hover:bg-gray-100 ${ActiveTab.value === tab.value && 'bg-black text-white hover:bg-gray-950'} font-medium cursor-pointer shadow-sm hover:shadow-md flex-1 p-2.5 text-center rounded-full`}>
              {tab.label}
            </Link>
           ))}
          </ul>
          <ul className='lg:flex-1 flex items-center justify-evenly lg:justify-end gap-3 w-full rounded-full font-medium p-1 h-full text-xs' >
            <div className='flex items-center justify-center gap-1 shadow-lg rounded-xl p-1'>
              <span 
              data-tooltip-id="wsp-render-format" 
              data-tooltip-content='Self Created' 
              onClick={() => setDisplayTerm('self-created') }
              className={`rounded-xl hover:bg-gray-100 cursor-pointer p-2 ${DisplayTerm === 'self-created' && 'bg-black text-white hover:bg-gray-950'}`}>
                <FolderPlusIcon size={20} strokeWidth='2.5' />
              </span>
              <span 
              data-tooltip-id="wsp-render-format" 
              data-tooltip-content='Member In' 
              onClick={() => setDisplayTerm('member-in') }
              className={`rounded-xl hover:bg-gray-100 cursor-pointer p-2 ${DisplayTerm === 'member-in' && 'bg-black text-white hover:bg-gray-950'}`}>
                <UserRoundCheck size={20} strokeWidth='2.5' />
              </span>
              <ReactTooltip id="wsp-render-format" place="bottom" offset={12} delayHide={2} />
            </div>
            <div className='border-none outline-none flex items-center transition-colors duration-200 justify-center rounded-xl gap-2 w-fit'>
              <section className='flex items-center justify-center cursor-pointer rounded-full gap-2 w-full'>
                <Optioncard placeholder='SORTBY' selectedValue={ActiveSort} options={SortOptions} onChange={(option) => setActiveSort(option)}  />
              </section>
            </div>
          </ul>
        </nav>
      </main>
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 p-2 rounded-lg' >
        {Workspaces.map((wsp,index) => (
          <WorkspaceCard key={index + 1} {...wsp} />
        ))}
      </div>
      {Loading && (
       <div className='p-3 rounded-xl flex flex-col gap-10'>
         <WorkspaceLoader/>
       </div>
      )}
    </div>
  );
}
