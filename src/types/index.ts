export type Role = 'admin' | 'assignee';

export interface User {
  id: string;
  role: Role;
}

export interface Folder {
  id: string;
  dateString: string; // ISO date string or formatted string e.g. "2026-05-12"
  name: string; // e.g. "Monday, May 12, 2026"
}

export type TaskType = 'CODE and practice' | 'Exploring' | 'Theory and general';

export interface Task {
  id: string;
  folderId: string;
  name: string;
  description: string;
  type: TaskType;
  comments: string;
  docUploaded: boolean;
  docFileName?: string;
  mandatoryUpload: boolean;
  completed: boolean;
}
