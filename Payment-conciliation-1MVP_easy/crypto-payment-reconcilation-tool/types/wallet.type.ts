export type WalletStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'ARCHIVED'

type WalletAssetType = {
  name: string;
  symbol: string;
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

  onViewDetails?: () => void;
  onSend?: () => void;
  onReceive?: () => void;
  onArchive?: () => void;
  onDisconnect?: () => void;
};
