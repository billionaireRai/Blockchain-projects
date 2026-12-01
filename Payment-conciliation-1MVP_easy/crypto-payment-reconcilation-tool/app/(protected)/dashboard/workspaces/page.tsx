'use client'

import { useState } from 'react';
import { WorkspaceCardProps } from '@/types/workspace.type';
import { Wallet, ArrowLeftRight, FileText, ShieldCheck } from 'lucide-react';
import WorkspaceCard from '@/components/Workspacecard';

export default function WorkspaceList() {
  const [Workspaces, setWorkspaces] = useState<WorkspaceCardProps[]>([{
    id: 'ws_001',
    name: 'AlpheNex',
    description: 'Main workspace for managing business payments, transactions, and financial reconciliation.',
    status: 'ACTIVE',
    memberCount: 5,
    members: [
     {
       userid: '1',
       username: 'amritanshraii',
       avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
     },
     {
       userid: '2',
       username: 'johnsmith',
       avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
     },
     {
       userid: '3',
       username: 'wilsonsara',
       avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
     }
    ],
    createdAt: '2026-11-12T10:00:00.000Z',
    metrics: [
      { label: 'Volume', value: '₹2.4L', icon: Wallet },
      { label: 'Transactions', value: '1.2K', icon: ArrowLeftRight },
      { label: 'Invoices', value: '48', icon: FileText },
      { label: 'Reconciled', value: '99.8%', icon: ShieldCheck },
    ]
  }]);

  return (
    <div className="h-screen rounded-lg">
      {Workspaces.map((wsp,index) => (
        <WorkspaceCard key={index + 1} {...wsp} />
      ))}
    </div>
  );
}
