export type Priority = 'NOPRIORITY' | 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type Status = 'TODO' | 'DOING' | 'COMPLETED' | 'ONHOLD' | 'BACKLOG';

export type ActivityType =
  | 'CREATED'
  | 'UPDATED'
  | 'STATUS_CHANGED'
  | 'PRIORITY_CHANGED'
  | 'ASSIGNED'
  | 'UNASSIGNED'
  | 'COMMENTED';
