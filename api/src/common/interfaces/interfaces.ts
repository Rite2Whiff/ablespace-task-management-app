import { Priority, Status } from '../types/types';

export interface AuthPayload {
  id: string;
  role: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  startDate: Date;
  dueDate: Date;
  createdById: string;
  projectId: string;
  resources: string;
  parentTaskId?: string;
}
