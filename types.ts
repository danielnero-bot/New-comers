export enum Screen {
  DASHBOARD = 'dashboard',
  ADD_CONVERT = 'add_convert',
  PROFILE = 'profile',
  LOGS = 'logs',
  ATTENDANCE = 'attendance',
  MILESTONES = 'milestones'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  joinDate: string;
  status: 'Needs Mentor' | 'In Progress' | 'Thriving' | 'Completed' | 'New';
  statusColor: 'red' | 'yellow' | 'green' | 'blue';
  mentor?: string;
  progress?: number;
}

export interface Log {
  id: string;
  date: string;
  author: string;
  content: string;
  sentiment: 'Engaged' | 'Hesitant' | 'Needs Support';
}

export interface AttendanceRecord {
  id: string;
  name: string;
  avatar: string;
  subText: string;
  attended: boolean;
}
