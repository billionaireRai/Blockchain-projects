import { StaticImageData } from "next/image";

export type WalletStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'ARCHIVED'

type WalletAssetType = {
  name: string;
  symbol: string;
  icon:StaticImageData;
  amount: string;
  value: string;
  change?: string;
};

export interface WalletCardProps  {
  name:string ;
  address:string ;
  status:WalletStatus
  balance?: string;
  network?: string;
  transactionCount?: number;
  assets?: WalletAssetType[];
  isArchived:boolean;
  isDefault:boolean;
};
