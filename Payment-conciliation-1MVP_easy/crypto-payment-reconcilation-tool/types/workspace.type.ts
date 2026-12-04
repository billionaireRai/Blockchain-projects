import { type LucideIcon } from 'lucide-react' ;

export type WorkspaceStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED' ;

export type WorkspaceTabType = 'All' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' ;

export type WorkspaceSortType = 'RECENTLY_UPDATED' | 'NEWEST_FIRST' | 'OLDEST_FIRST' | 'NAME_ASC' | 'NAME_DESC' | 'MOST_MEMBERS' | 'MOST_TRANSACTION';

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
  iconimg:string;
  description: string;
  status: WorkspaceStatus;
  memberCount: number;
  members?: WorkspaceMember[];
  createdAt?: string;
  metrics?: WorkspaceMetric[];
}