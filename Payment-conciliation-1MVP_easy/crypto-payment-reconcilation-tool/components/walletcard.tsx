"use client";

import { useState } from "react";
import {
  Wallet,
  Copy,
  Check,
  MoreHorizontal,
  ExternalLink,
  ArrowUpRight,
  ArrowDownLeft,
  Coins,
  Activity,
  ShieldCheck,
  Archive,
  Unplug,
  Eye,
  EyeOff,
  Network,
} from "lucide-react";

import { WalletStatus , WalletCardProps ,  } from "@/types/wallet.type";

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

export default function WalletCard({
  name = "Personal Wallet",
  status = "ARCHIVED",
  address = "0x...abcdefgh",

  balance,
  network,
  transactionCount,
  assets = [],

  onViewDetails,
  onSend,
  onReceive,
  onArchive,
  onDisconnect,
}: WalletCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [balanceVisible, setBalanceVisible] = useState(true);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy wallet address:", error);
    }
  };

  return (
    <div className="
      relative w-full max-w-[480px]
      overflow-visible font-rubik
      rounded-[22px] border border-[#E7E8ED]
      bg-white shadow-[0_8px_28px_rgba(15,23,42,0.045)]
      transition-all duration-300
      hover:-translate-y-1 hover:shadow-xl
    ">

      {/* MAIN CARD */}
      <div className="overflow-hidden rounded-[22px]">

        {/* HEADER */}
        <header className="flex items-start justify-between gap-3 p-4">

          <div className="flex min-w-0 items-center gap-3">

            {/* WALLET IMAGE */}
            <div className="relative flex size-[58px] shrink-0 items-center justify-center rounded-2xl bg-[#F2F2F5] p-2.5">
              <img
                src="/images/wallet.png"
                width={52}
                height={52}
                alt="Wallet"
                className="size-full rounded-xl object-cover"
              />

              <span className={`
                absolute bottom-1.5 right-1.5
                size-3 rounded-full border-2 border-white
                ${statusDotStyles[status]}
              `} />
            </div>

            {/* WALLET DETAILS */}
            <div className="min-w-0 flex-1">

              <div className="flex flex-wrap items-center gap-2">

                <h3 className="truncate text-base font-bold tracking-tight text-[#17181B]">
                  {name}
                </h3>

                <span className={`
                  inline-flex shrink-0 items-center gap-1.5
                  rounded-full border px-2 py-1
                  text-[9px] font-semibold
                  ${statusStyles[status]}
                `}>
                  <span className={`size-1.5 rounded-full ${statusDotStyles[status]}`} />
                  {status}
                </span>

              </div>

              {/* ADDRESS */}
              <div className="mt-1.5 flex min-w-0 items-center gap-2">

                <p className="truncate text-xs text-[#858791]">
                  {address}
                </p>

                <button
                  type="button"
                  onClick={copyAddress}
                  title="Copy wallet address"
                  aria-label="Copy wallet address"
                  className="shrink-0 text-[#858791] transition hover:text-black"
                >
                  {copied ? (
                    <Check size={14} className="text-emerald-600" />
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
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`
              flex size-9 shrink-0 items-center justify-center
              rounded-xl transition-all
              ${menuOpen
                ? "bg-black text-white"
                : "bg-[#F5F5F7] text-[#555]"
              }
              hover:bg-black hover:text-white
            `}
          >
            <MoreHorizontal size={19} />
          </button>

        </header>


        {/* BALANCE SECTION */}
        <section className="px-4 pb-4">

          <div className="rounded-2xl bg-gradient-to-br from-[#F7F7F9] to-[#F0F0F3] p-4">

            <div className="flex items-center justify-between">

              <p className="text-xs font-medium text-[#858791]">
                Total Wallet Balance
              </p>

              <button
                type="button"
                onClick={() => setBalanceVisible((prev) => !prev)}
                aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                className="text-[#858791] transition hover:text-black"
              >
                {balanceVisible ? (
                  <Eye size={16} />
                ) : (
                  <EyeOff size={16} />
                )}
              </button>

            </div>

            <h2 className="mt-1 text-[27px] font-extrabold tracking-[-1px] text-[#17181B]">
              {balanceVisible ? balance ?? "—" : "••••••••"}
            </h2>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-1.5 text-[#777985]">
                <Network size={14} />
                <span className="text-[11px] font-medium">
                  {network || "Network not specified"}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[#777985]">
                <Activity size={14} />
                <span className="text-[11px] font-medium">
                  {transactionCount ?? "—"} Transactions
                </span>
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

          {onSend && (
            <button
              type="button"
              onClick={onSend}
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
          )}

          {onReceive && (
            <button
              type="button"
              onClick={onReceive}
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
          )}

          {onViewDetails && (
            <button
              type="button"
              onClick={onViewDetails}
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
          )}

        </footer>

      </div>


      {/* WALLET MANAGEMENT POPUP */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close wallet menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="
            absolute right-3 top-[65px] z-50
            w-[215px] overflow-hidden
            rounded-2xl border border-[#E8E8ED]
            bg-white p-1.5
            shadow-[0_15px_45px_rgba(0,0,0,0.14)]
            animate-in fade-in zoom-in-95 duration-150
          ">

            <div className="px-3 py-2">
              <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#A0A1A8]">
                Wallet Management
              </p>
            </div>

            {/* COPY ADDRESS */}
            <button
              type="button"
              onClick={() => {
                void copyAddress();
                setMenuOpen(false);
              }}
              className="
                flex w-full items-center gap-3 rounded-xl
                px-3 py-2.5 text-left text-xs font-medium
                text-[#323339] transition hover:bg-[#F4F4F6]
              "
            >
              <Copy size={16} className="text-[#777985]" />
              {copied ? "Address Copied" : "Copy Address"}
            </button>

            {onViewDetails && (
              <button
                type="button"
                onClick={() => {
                  onViewDetails();
                  setMenuOpen(false);
                }}
                className="
                  flex w-full items-center gap-3 rounded-xl
                  px-3 py-2.5 text-left text-xs font-medium
                  text-[#323339] transition hover:bg-[#F4F4F6]
                "
              >
                <ExternalLink size={16} className="text-[#777985]" />
                View Wallet Details
              </button>
            )}

            <div className="my-1.5 border-t border-[#EEEEF1]" />

            {onArchive && (
              <button
                type="button"
                onClick={() => {
                  onArchive();
                  setMenuOpen(false);
                }}
                className="
                  flex w-full items-center gap-3 rounded-xl
                  px-3 py-2.5 text-left text-xs font-medium
                  text-[#777985] transition hover:bg-[#F4F4F6]
                "
              >
                <Archive size={16} />
                Archive Wallet
              </button>
            )}

            {onDisconnect && (
              <button
                type="button"
                onClick={() => {
                  onDisconnect();
                  setMenuOpen(false);
                }}
                className="
                  flex w-full items-center gap-3 rounded-xl
                  px-3 py-2.5 text-left text-xs font-medium
                  text-red-500 transition hover:bg-red-50
                "
              >
                <Unplug size={16} />
                Disconnect Wallet
              </button>
            )}

            <div className="my-1.5 border-t border-[#EEEEF1]" />

            <div className="flex items-center gap-2 px-3 py-2">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span className="text-[10px] font-medium text-[#92949E]">
                Wallet security enabled
              </span>
            </div>

          </div>
        </>
      )}

    </div>
  );
}