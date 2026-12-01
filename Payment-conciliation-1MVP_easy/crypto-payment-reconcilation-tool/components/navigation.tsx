'use client'


import Image from "next/image";
import logo from '@/public/images/paylume-logo.png' ;
import Icon from '@/public/images/paylume-icon.png' ;
import Link from "next/link";
import { useState , useRef } from "react"
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NavItemsType } from "@/types/navitem.type"
import { useWorkspaceState } from "@/states/workspace.state";
import { ArrowLeftRight, RefreshCcw, Wallet, Users, Loader2,FileText, BarChart3 , LogIn , UserRoundPlus, WalletCardsIcon, AtSignIcon, LayoutDashboardIcon, ListChevronsUpDown, ListChevronsDownUp, ArrowRightCircle, LogsIcon, LogOut, FileCodeCornerIcon, TagsIcon, MessageCircle, Blocks } from "lucide-react";
import usePopClose from "@/hooks/usePopClose";
import { useAuthState } from "@/states/auth.state";
import { useGlobalUI } from "@/states/ui.state";

export default function NavigationBar() {
  const currentpath = usePathname() ; // initializing usePathname hook...
  const pathNotAllowed = ['/auth/'];
  const { setlogoutModal } = useGlobalUI() ;
  const { isAuth , authStatus , user } = useAuthState() ;
  const { activeWorkspaceId } = useWorkspaceState() ; 
  const [loading, setloading] = useState<boolean>(false);
  const [openOptions, setopenOptions] = useState<boolean>(false);
  const [loginPop, setloginPop] = useState<boolean>(false);
  const optionRef = useRef<HTMLDivElement>(null);
  const loginPopUpRef = useRef<HTMLDivElement>(null)

  // navigations items in option... 
const navItems: NavItemsType[] = [
  {
    icon: <LayoutDashboardIcon size={25} />,
    label: "Dashboard",
    description:
      "Monitor transactions, balances, reconciliation status, and key financial insights.",
  },
  {
    icon: <ArrowLeftRight size={25} />,
    label: "Transactions",
    urlRoute: "transactions",
    description:
      "View, filter, and track transactions, payment sources, and statuses.",
  },
  {
    icon: <RefreshCcw size={25} />,
    label: "Reconciliations",
    urlRoute: "reconciliations",
    description:
      "Match financial records, identify discrepancies, and track reconciliation progress.",
  },
  {
    icon: <Wallet size={25} />,
    label: "Wallets",
    urlRoute: "wallets",
    description:
      "Manage connected wallets, monitor balances, and track fund movements.",
  },
  {
    icon: <Users size={25} />,
    label: "Users",
    urlRoute: "users",
    description:
      "Manage team members, assign roles, and control access permissions.",
  },
  {
    icon: <FileText size={25} />,
    label: "Invoices",
    urlRoute: "invoices",
    description:
      "Create and track invoices, payments, due dates, and outstanding amounts.",
  },
  {
    icon: <BarChart3 size={25} />,
    label: "Reports",
    urlRoute: "reports",
    description:
      "Analyze transaction activity, financial performance, and reconciliation metrics.",
  },
  {
    icon: <LogsIcon size={25} />,
    label: "Audit Logs",
    urlRoute: "auditlogs",
    description:
      "Review user activities, security events, and system changes.",
  },
];

usePopClose(loginPop,setloginPop,loginPopUpRef) ;
usePopClose(openOptions,setopenOptions,optionRef) ;

if (pathNotAllowed.some((p) =>  currentpath.startsWith(p))) return null ;

  // function for path matching...
  function MatchCurrentPath(path:string) : boolean {
    if (path === currentpath) return true ; 
    else return false ;
  } 

  // funtion for wallet login process...
  async function handleWalletAuth() {
    setopenOptions(false);
    setloading(true);
    setTimeout(() => {
      setloading(false);
    }, 4000);
  }

  return (
    <>
     <div className="fixed top-1 w-full z-20 rounded-2xl px-2 bg-tr ashadow-md">
      <div className="relative flex items-center justify-between rounded-full backdrop-blur-sm font-rubik p-1">
        <section className="rounded-full shrink-0" >
          <Image src={logo} alt="paylume.logo" height={150} width={150} className=" rounded-full hidden md:block" />
          <Image src={Icon} alt="paylume.logo" height={40} width={40} className=" rounded-full md:hidden" />
        </section>
        <section className="flex flex-col md:flex-row items-center justify-center gap-1 rounded-xl md:rounded-full">
        <div className="flex flex-wrap items-center justify-center gap-1 border border-gray-200 shadow-sm rounded-full p-1">
            <Link href={'/marketing/documentation'} className={`${MatchCurrentPath('/marketing/documentation') && 'border ring-3 border-zinc-600 ring-zinc-700/10'} relative bg-zinc-50 dark:text-white cursor-pointer flex items-center justify-center gap-1.5 rounded-full py-2 px-3 ease-out hover:bg-zinc-100`}>
              <FileCodeCornerIcon size={20} />
              <span>Documentation</span>
            </Link>
            <Link href={'/marketing/contact'} className={`${MatchCurrentPath('/marketing/contact') && 'border ring-3 border-zinc-600 ring-zinc-700/10'} relative bg-zinc-50 dark:text-white cursor-pointer flex items-center justify-center gap-1.5 rounded-full py-2 px-3 ease-out hover:bg-zinc-100`}>
              <MessageCircle size={20} />
              <span>Contact</span>
            </Link>
            <Link href={'/marketing/pricing'} className={`${MatchCurrentPath('/marketing/pricing') && 'border ring-3 border-zinc-600 ring-zinc-700/10'} relative bg-zinc-50 dark:text-white cursor-pointer flex items-center justify-center gap-1.5 rounded-full py-2 px-3 ease-out hover:bg-zinc-100`}>
              <TagsIcon size={20} />
              <span>Pricing</span>
            </Link>
        </div>
         {( isAuth && authStatus === 'authenticated' ) ? (
          <div className="flex items-center gap-2 justify-center w-fit rounded-full">
           {/* <div 
            onClick={() => { setopenOptions(!openOptions) }} 
            className="flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-white dark:text-white hover:bg-gray-50 p-2 text-black">
            { openOptions ? <ListChevronsDownUp size={20} /> : <ListChevronsUpDown size={20} /> }
           </div> */}
           <button onClick={() => setlogoutModal(true)} className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-950  px-3 py-2 text-white ease-out hover:bg-zinc-900 ring-0 hover:ring-4 hover:ring-zinc-950/5" >
            <LogOut size={20} />
            <span>Log Out</span>
           </button>
          </div>
          ) : (
          <div className="flex items-center gap-2 justify-center w-fit rounded-full p-1 border border-gray-200 shadow-sm">
            <div onClick={() => { setloginPop(!loginPop) }} className="relative bg-zinc-50 dark:text-white cursor-pointer flex items-center justify-center gap-1.5 rounded-full py-2 px-3 ease-out hover:bg-zinc-100">
              { !loading ? (
                <>
                  <LogIn size={20} />
                  <span>Login</span>
                </>
               ) : (
                <Loader2 className="animate-spin"/>
               )}
              {loginPop && (
               <motion.div 
                 ref={loginPopUpRef}
                 initial={{ opacity: 0, scale: 0.85, y: 12 }}
                 animate={{ opacity: 1, scale: 1, y: -10 }}
                 exit={{ opacity: 0, scale: 0.9, y: -4, x: -4 }}
                 transition={{ type: "spring", stiffness: 150, damping: 8, mass: 0.5 }}
                 style={{ transformOrigin: 'top right', willChange: 'transform, opacity' }}
                 className="absolute bg-white -left-30 top-15 shadow-lg rounded-xl w-80 max-w-sm p-1 flex flex-col items-center justify-center gap-1" >
                  <Link href={'/auth/login'} className="rounded-2xl hover:bg-gray-100 flex items-center justify-center gap-1 p-2">
                    <div className="p-2 rounded-full"><AtSignIcon size={25} /></div>
                    <div className="flex flex-col">
                      <span className="font-semibold rounded-2xl p-1 text-lg">Email Address</span>
                      <p className="text-xs text-gray-400 rounded-lg px-1">Authenticate securely with traditional email & password method.</p>
                    </div>
                  </Link>
                  <div onClick={handleWalletAuth} className="rounded-xl hover:bg-gray-100 flex items-center justify-center gap-1 p-2">
                    <div className="p-2 rounded-full"><WalletCardsIcon size={25} /></div>
                    <div className="flex flex-col">
                      <span className="font-semibold rounded-2xl p-1 text-lg">Crypto Wallet</span>
                      <p className="text-xs text-gray-400 rounded-lg px-1">Connect your wallet for seamless Web3 authentication</p>
                    </div>
                  </div>
               </motion.div>
              )}
            </div>
            <Link href={'/auth/register'} className="flex cursor-pointer items-center justify-center gap-1.5 border border-black rounded-full bg-zinc-950  px-3 py-2 text-white ease-out hover:bg-zinc-900 ring-0 hover:ring-4 hover:ring-zinc-950/5"
            >
              <UserRoundPlus size={20} />
              <span>Register</span>
            </Link>
          </div>
         )}
        </section>
      </div>
     {/* {openOptions && (
       <motion.div
         ref={optionRef}
         initial={{ opacity: 0, scale: 0.85, y: -8 }}
         animate={{ opacity: 1, scale: 1, y: 0 }}
         exit={{ opacity: 0, scale: 0.9, y: -5 }}
         transition={{ type: "spring", stiffness: 350, damping: 22, mass: 0.6 }}
         style={{ transformOrigin: 'top right', willChange: 'transform, opacity' }}
         className="absolute bg-white dark:bg-black top-18 right-0 font-rubik w-fit max-w-3/4 p-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 shadow-lg rounded-xl"
       >
        {navItems.map((nav,index) => (
         <Link href={`/dashboard/${activeWorkspaceId}/${nav.urlRoute || ''}`} key={index} className="rounded-xl cursor-pointer border border-white hover:border-zinc-400 hover:bg-zinc-100 ring-0 hover:ring-3 hover:ring-zinc-600/10 flex items-center justify-start gap-1 p-2 transition-colors duration-300">
           <div className="flex flex-col items-start justify-center">
             <div className="font-semibold flex items-center justify-start rounded-2xl p-1 text-md">
              <span className="p-2 rounded-full">{nav.icon}</span>
              <span>{nav.label}</span>
             </div>
             <p className="text-xs text-gray-400 rounded-lg px-1 mx-3">{nav.description}</p>
           </div>
         </Link>
        ))}
        <Link href='/dashboard/workspaces' className="rounded-xl cursor-pointer border border-white hover:border-zinc-400 hover:bg-zinc-100 ring-0 hover:ring-3 hover:ring-zinc-600/10 flex items-center justify-start gap-1 p-2 transition-colors duration-300">
           <div className="flex flex-col items-start justify-center">
             <div className="font-semibold flex items-center justify-start rounded-2xl p-1 text-md">
              <span className="p-2 rounded-full"><Blocks size={25} /></span>
              <span>Workspaces</span>
             </div>
             <p className="text-xs text-gray-400 rounded-lg px-1 mx-3">Create and manage workspaces, team members, wallets, and settings.</p>
           </div>
         </Link>
        <Link href={`/profile/${user?.username}`} className="rounded-xl group cursor-pointer border border-white hover:border-red-600 hover:bg-red-50 hover:ring-3 hover:ring-red-700/8 flex gap-1 items-center justify-center p-2 transition-colors duration-300">
         <div className="size-14 shrink-0 overflow-hidden rounded-full">
           <Image
             src={ user?.profilepic || "/images/amritansh-avatar.png" }
             alt="user-avatar"
             width={56}
             height={56}
             className="size-full rounded-full object-cover"
           />
         </div>
         <div className="flex flex-col">
          <span className="font-semibold rounded-2xl p-1 text-md">{user?.username}</span>
          <p className="text-xs text-gray-400 rounded-lg px-1">Go to your profile on paylume by username {user?.username}</p>
         </div>
         <motion.div
          initial={{ opacity: 0, scale: 0.7 , x: 0 }}
          animate={{ opacity: 1, scale: 1 , x:8 }}
          exit={{ opacity: 0, scale: 0.7 , x:-4 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="p-2 rounded-full hidden group-hover:block">
          <ArrowRightCircle size={30} />
         </motion.div>
        </Link>
       </motion.div>
      )} */}

      {/* start with puting profile access on nav bar... */}
     </div>
    </>
  )
}