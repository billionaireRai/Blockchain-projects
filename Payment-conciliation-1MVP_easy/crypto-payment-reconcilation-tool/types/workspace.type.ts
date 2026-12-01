import { type LucideIcon } from 'lucide-react' ;

export type WorkspaceStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED' ;

export interface WorkspaceMember {
  userid: string;
  avatar:string ;
  username: string;
}

export interface WorkspaceMetric {
  label: string;
  value: string | number;
  icon: LucideIcon;
}

export interface WorkspaceCardProps {
  id: string;
  name: string;
  description: string;
  status: WorkspaceStatus;
  memberCount: number;
  members?: WorkspaceMember[];
  createdAt?: string;
  metrics?: WorkspaceMetric[];
}