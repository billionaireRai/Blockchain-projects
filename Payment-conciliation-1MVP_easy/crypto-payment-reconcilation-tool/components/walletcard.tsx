"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, MoreHorizontal, ExternalLink, ArrowUpRight, ArrowDownLeft, Coins, Activity, Archive, Eye, EyeOff, Network, Trash2Icon, ExternalLinkIcon ,Pencil, Pin, RefreshCw, ArrowLeftRight, ShieldCheck } from "lucide-react";
import { WalletStatus , WalletCardProps  } from "@/types/wallet.type";
import Image from "next/image";
import { toast } from "react-toastify";
import usePopClose from "@/hooks/usePopClose";
import { PopOptionTypes } from "@/types/option.type";

const statusStyles: Record<WalletStatus, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  INACTIVE: "bg-amber-50 text-amber-700 border-amber-200",
  SUSPENDED: "bg-gray-100 text-gray-600 border-gray-200",
  ARCHIVED: "bg-orange-100 text-orange-600 border-orange-200",
};

const statusDotStyles: Record<WalletStatus, string> = {
  ACTIVE: "bg-emerald-500",
  INACTIVE: "bg-amber-500",
  SUSPENDED: "bg-gray-400",
  ARCHIVED: "bg-orange-400",
};

export default function WalletCard({ name = "Personal Wallet",status = "ARCHIVED", address = "0x...abcdefgh", balance, network, transactionCount, assets = [] ,isArchived=false , isDefault=false }: WalletCardProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [Archived, setArchived] = useState<boolean>(isArchived);
  const [Default, setDefault] = useState<boolean>(isDefault)
  const [balanceVisible, setBalanceVisible] = useState<boolean>(true);
  
  // function for address copying...
  const CopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      toast.success(`Wallet address copied ${address}`)
      setCopied(true);
      setMenuOpen(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Unable to copy wallet address:", error);
    }
  };

  // function for Archive wallet...
  async function HandleArchiveToggle() {
    
  }

  async function HandleViewDetails() {
    
  }

  async function HandleDeleteWallet() {
    
  }

  async function HandleEditName() {
    
  }

  async function HandleSetDefault() {
    
  }

  async function HandleRefreshBalance() {
    
  }

  async function HandleManagePermissions() {
    
  }
  
  const WalletOptions: PopOptionTypes[] = [
  {
    icon: <Copy size={18} />,
    label: copied ? "Address copied" : "Copy address",
    value: "copy",
    onhandle: CopyAddress,
  },
  {
    icon: <Pencil size={18} />,
    label: "Edit wallet name",
    value: "edit",
    onhandle: HandleEditName,
  },
  {
    icon: <Pin size={18} />,
    label: "Set as default wallet",
    value: "default",
    onhandle: HandleSetDefault,
  },
  {
    icon: <RefreshCw size={18} />,
    label: "Refresh wallet",
    value: "refresh",
    onhandle: HandleRefreshBalance,
  },
  {
    icon: <ShieldCheck size={18} />,
    label: "Manage wallet settings",
    value: "permissions",
    onhandle: HandleManagePermissions,
  },
  {
    icon: <Archive size={18} />,
    label: Archived ? "Remove archive wallet" : "Archive wallet",
    value: "archive",
    onhandle: HandleArchiveToggle,
  },
  {
    icon: <ExternalLinkIcon size={18} />,
    label: "View wallet details",
    value: "details",
    onhandle: HandleViewDetails,
  },
  {
    icon: <Trash2Icon size={18} />,
    label: "Delete wallet",
    value: "delete",
    onhandle: HandleDeleteWallet,
  },
  ];

  usePopClose(menuOpen,setMenuOpen,menuRef);

  return (
    <div className="w-full max-w-120 font-rubik rounded-2xl border border-gray-200 shadow-lg bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
    ">
      {/* MAIN CARD */}
      <div className="rounded-2xl p-1.5">
        {/* HEADER */}
        <header className="flex items-start justify-between gap-3 p-4">
          <div className="flex min-w-0 items-center gap-2">
            {/* WALLET IMAGE */}
            <div className="relative flex size-14.5 shrink-0 items-center justify-center rounded-full bg-gray-100 p-3">
              <Image src="/images/wallet.png" width={52} height={52} alt="Wallet" className="size-full rounded-xl object-cover" />
              <span className={`absolute bottom-2.5 right-2 size-3 rounded-full border-2 border-white ${statusDotStyles[status]}`} />
            </div>
            {/* WALLET DETAILS */}
            <div className="min-w-0 flex flex-col rounded-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="truncate text-lg font-bold tracking-tight text-gray-900">{name}</span>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-semibold
                  ${statusStyles[status]}`}>
                  <span className={`size-1.5 rounded-full ${statusDotStyles[status]}`} />
                  {status}
                </span>
              </div>
              {/* ADDRESS */}
              <div className="mt-1.5 flex min-w-0 items-center gap-2">
                <button
                  type="button"
                  onClick={CopyAddress}
                  title="Copy wallet address"
                  aria-label="Copy wallet address"
                  className="shrink-0 text-gray-400 flex items-center justify-center gap-1.5 py-1 px-2 rounded-full cursor-pointer transition hover:text-gray-500 hover:bg-gray-50"
                >
                <p className="truncate text-xs">{address}</p>
                  {copied ? (
                    <Check size={20} className="text-emerald-500 font-semibold p-1 rounded-full bg-emerald-50 border border-emerald-500" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* MENU CONTROLLER */}
          <button
            type="button"
            aria-label="Wallet options"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="relative flex size-9 shrink-0 items-center justify-center rounded-xl cursor-pointer hover:bg-gray-100 text-gray-800"
          >
            <MoreHorizontal size={19} />
             {menuOpen && (
              <motion.div ref={menuRef} 
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.96, y: -5 }}
                transition={{ type: 'spring', stiffness:400, damping: 28 }}
                style={{ transformOrigin: 'top right' }}
                className='absolute border border-gray-200 shadow-lg top-0 right-0 flex flex-col items-center p-2 bg-white rounded-xl h-fit w-60 max-w-70'>
                {WalletOptions.map((control,index) => (
                  <motion.div 
                   key={index} 
                   onClick={control.onhandle}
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
          </button>
        </header>


        {/* BALANCE SECTION */}
        <section className="px-4 pb-4">
          <div className="rounded-2xl bg-linear-to-tr from-zinc-100 to-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">Total Wallet Balance</span>
              <button
                type="button"
                onClick={() => setBalanceVisible((prev) => !prev)}
                className="text-gray-500 cursor-pointer transition duration-200 hover:text-black"
              >
                {balanceVisible ? ( <Eye size={16} /> ) : ( <EyeOff size={16} /> )}
              </button>
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-gray-800">
              {balanceVisible ? balance ?? "——" : "••••••••"}
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-between">
              <div className="flex items-center gap-1.5 text-[#777985]">
                <Network size={14} />
                <span className="text-[11px] font-medium">{network}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#777985]">
                <Activity size={14} />
                <span className="text-[11px] font-medium">{transactionCount ?? "——"} Transactions</span>
              </div>
            </div>
          </div>
        </section>


        {/* ASSET HOLDINGS */}
        <section className="px-4 pb-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#17181B]">
              Asset Holdings
            </h4>
            <span className="text-[10px] font-medium text-[#92949E]">
              {assets.length} Assets
            </span>

          </div>

          {assets.length > 0 ? (

            <div className="flex flex-col">

              {assets.map((asset, index) => (
                <div
                  key={`${asset.symbol}-${index}`}
                  className={`
                    flex items-center justify-between gap-3 py-3
                    ${index !== assets.length - 1 ? "border-b border-[#EEEEF1]" : ""}
                  `}
                >

                  {/* ASSET IDENTITY */}
                  <div className="flex min-w-0 items-center gap-2.5">

                    <div className="
                      flex size-9 shrink-0 items-center
                      justify-center rounded-full
                      bg-[#F0F0F3] text-xs font-bold text-[#27282C]
                    ">
                      {asset.symbol.slice(0, 1)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#17181B]">
                        {asset.name}
                      </p>

                      <p className="mt-0.5 text-[10px] text-[#92949E]">
                        {asset.amount} {asset.symbol}
                      </p>
                    </div>

                  </div>

                  {/* ASSET VALUE */}
                  <div className="shrink-0 text-right">

                    <p className="text-xs font-bold text-[#17181B]">
                      {asset.value}
                    </p>

                    {asset.change && (
                      <p className={`
                        mt-0.5 text-[10px] font-semibold
                        ${asset.change.startsWith("-")
                          ? "text-red-500"
                          : "text-emerald-600"
                        }
                      `}>
                        {asset.change}
                      </p>
                    )}

                  </div>

                </div>
              ))}

            </div>

          ) : (

            <div className="
              flex flex-col items-center justify-center
              rounded-xl border border-dashed border-[#E5E5EA]
              bg-[#FAFAFB] px-4 py-5 text-center
            ">
              <Coins size={22} className="text-[#A1A1AA]" />

              <p className="mt-2 text-xs font-semibold text-[#555660]">
                No asset details available
              </p>

              <p className="mt-1 text-[10px] text-[#92949E]">
                Asset information will appear here once synced.
              </p>
            </div>

          )}

        </section>


        {/* FOOTER CONTROLLERS */}
        <footer className="
          grid grid-cols-2 gap-2
          border-t border-[#EEEEF1] p-3
        ">

            <button
              type="button"
              disabled={status !== "ACTIVE"}
              className="
                flex items-center justify-center gap-2
                rounded-xl border border-[#E7E8ED]
                bg-white py-2.5 text-xs font-semibold
                text-[#17181B] transition
                hover:bg-[#F5F5F7]
                disabled:cursor-not-allowed disabled:opacity-40
              "
            >
              <ArrowUpRight size={15} />
              Send
            </button>

            <button
              type="button"
              disabled={status !== "ACTIVE"}
              className="
                flex items-center justify-center gap-2
                rounded-xl border border-[#E7E8ED]
                bg-white py-2.5 text-xs font-semibold
                text-[#17181B] transition
                hover:bg-[#F5F5F7]
                disabled:cursor-not-allowed disabled:opacity-40
              "
            >
              <ArrowDownLeft size={15} />
              Receive
            </button>

            <button
              type="button"
              className="
                col-span-2 flex items-center justify-center gap-2
                rounded-xl bg-[#111214] py-2.5
                text-xs font-semibold text-white
                transition hover:bg-[#303136]
              "
            >
              View Wallet Details
              <ExternalLink size={13} />
            </button>
        </footer>
      </div>
    </div>
  );
}