export enum UserRole {
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  STAFF = 'Staff',
}

export enum Department {
  FRANKS = 'Franks Restaurant',
  HOUSEKEEPING = 'Housekeeping',
  MAINTENANCE = 'Maintenance',
  FRONT_DESK = 'Front Desk',
  ADMIN = 'Administration',
  KITCHEN = 'Kitchen'
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: Department;
  phone: string;
  email: string;
  avatar?: string;
  points: number;
  badges: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string; // ISO date string
  type: 'SOCIAL' | 'OPERATIONAL' | 'WEDDING';
  details?: string;
  color?: string;
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  assignedTo: Department | 'ALL';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  isUrgent: boolean;
  date: string;
}

export interface IntegrationLink {
  name: string;
  url: string;
  icon: string;
  description: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  role: string;
  totalUnits: number;
  completedUnits: number;
  pointsReward: number;
  badgeReward: string;
  units: { id: string; title: string; isCompleted: boolean }[];
}

export interface ShoutOut {
  id: string;
  from: string;
  to: string;
  message: string;
  date: string;
  likes: number;
}
