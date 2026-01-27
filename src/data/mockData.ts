// Mock data for the Enterprise Real-Time Collaboration Platform

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'online' | 'offline' | 'away';
  lastActive: Date;
}

export interface Document {
  id: string;
  title: string;
  preview: string;
  lastEdited: Date;
  collaborators: User[];
  tags: string[];
  workspace: string;
}

export interface Workspace {
  id: string;
  name: string;
  description: string;
  icon: string;
  documentCount: number;
  memberCount: number;
  lastActivity: Date;
}

export interface Notification {
  id: string;
  type: 'mention' | 'update' | 'task' | 'comment';
  message: string;
  timestamp: Date;
  read: boolean;
  link: string;
}

export interface AnalyticsData {
  activeUsers: number;
  totalDocs: number;
  storageUsed: string;
  avgSessionTime: string;
  editsOverTime: Array<{ date: string; edits: number }>;
  topContributors: Array<{ name: string; contributions: number }>;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    role: 'admin',
    status: 'online',
    lastActive: new Date(),
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    email: 'michael.r@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    role: 'editor',
    status: 'online',
    lastActive: new Date(),
  },
  {
    id: '3',
    name: 'Emily Watson',
    email: 'emily.watson@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    role: 'editor',
    status: 'away',
    lastActive: new Date(Date.now() - 300000),
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    role: 'viewer',
    status: 'offline',
    lastActive: new Date(Date.now() - 3600000),
  },
];

// Mock Workspaces
export const mockWorkspaces: Workspace[] = [
  {
    id: '1',
    name: 'Product Design',
    description: 'Design documentation and specifications',
    icon: '🎨',
    documentCount: 42,
    memberCount: 8,
    lastActivity: new Date(),
  },
  {
    id: '2',
    name: 'Engineering',
    description: 'Technical documentation and architecture',
    icon: '⚙️',
    documentCount: 67,
    memberCount: 15,
    lastActivity: new Date(Date.now() - 1800000),
  },
  {
    id: '3',
    name: 'Marketing',
    description: 'Campaign strategies and content plans',
    icon: '📢',
    documentCount: 28,
    memberCount: 6,
    lastActivity: new Date(Date.now() - 3600000),
  },
  {
    id: '4',
    name: 'Sales',
    description: 'Sales materials and customer data',
    icon: '💼',
    documentCount: 35,
    memberCount: 10,
    lastActivity: new Date(Date.now() - 7200000),
  },
];

// Mock Documents
export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Q4 Product Roadmap',
    preview: 'Strategic planning document for Q4 product launches and feature development...',
    lastEdited: new Date(),
    collaborators: [mockUsers[0], mockUsers[1]],
    tags: ['roadmap', 'strategy', 'Q4'],
    workspace: 'Product Design',
  },
  {
    id: '2',
    title: 'API Documentation v2.0',
    preview: 'Comprehensive API reference guide for external developers and partners...',
    lastEdited: new Date(Date.now() - 1800000),
    collaborators: [mockUsers[1], mockUsers[2]],
    tags: ['api', 'documentation', 'technical'],
    workspace: 'Engineering',
  },
  {
    id: '3',
    title: 'Brand Guidelines 2026',
    preview: 'Updated brand identity guidelines including logo usage, color palette...',
    lastEdited: new Date(Date.now() - 3600000),
    collaborators: [mockUsers[0], mockUsers[3]],
    tags: ['brand', 'guidelines', 'design'],
    workspace: 'Marketing',
  },
  {
    id: '4',
    title: 'Sales Playbook',
    preview: 'Comprehensive sales strategies, scripts, and best practices for team...',
    lastEdited: new Date(Date.now() - 7200000),
    collaborators: [mockUsers[2], mockUsers[3]],
    tags: ['sales', 'playbook', 'strategy'],
    workspace: 'Sales',
  },
  {
    id: '5',
    title: 'Customer Onboarding Flow',
    preview: 'Step-by-step guide for new customer onboarding process...',
    lastEdited: new Date(Date.now() - 10800000),
    collaborators: [mockUsers[0], mockUsers[1], mockUsers[2]],
    tags: ['onboarding', 'customer', 'process'],
    workspace: 'Product Design',
  },
  {
    id: '6',
    title: 'System Architecture Diagram',
    preview: 'High-level overview of microservices architecture and data flow...',
    lastEdited: new Date(Date.now() - 14400000),
    collaborators: [mockUsers[1]],
    tags: ['architecture', 'system', 'technical'],
    workspace: 'Engineering',
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'mention',
    message: 'Sarah Chen mentioned you in Q4 Product Roadmap',
    timestamp: new Date(Date.now() - 300000),
    read: false,
    link: '/document/1',
  },
  {
    id: '2',
    type: 'update',
    message: 'API Documentation v2.0 has been updated',
    timestamp: new Date(Date.now() - 1800000),
    read: false,
    link: '/document/2',
  },
  {
    id: '3',
    type: 'task',
    message: 'New task assigned: Review Brand Guidelines',
    timestamp: new Date(Date.now() - 3600000),
    read: true,
    link: '/document/3',
  },
  {
    id: '4',
    type: 'comment',
    message: 'Michael Rodriguez commented on Sales Playbook',
    timestamp: new Date(Date.now() - 7200000),
    read: true,
    link: '/document/4',
  },
];

// Mock Analytics Data
export const mockAnalyticsData: AnalyticsData = {
  activeUsers: 156,
  totalDocs: 842,
  storageUsed: '245 GB',
  avgSessionTime: '2h 34m',
  editsOverTime: [
    { date: 'Mon', edits: 145 },
    { date: 'Tue', edits: 189 },
    { date: 'Wed', edits: 234 },
    { date: 'Thu', edits: 198 },
    { date: 'Fri', edits: 267 },
    { date: 'Sat', edits: 89 },
    { date: 'Sun', edits: 76 },
  ],
  topContributors: [
    { name: 'Sarah Chen', contributions: 342 },
    { name: 'Michael Rodriguez', contributions: 289 },
    { name: 'Emily Watson', contributions: 234 },
    { name: 'David Kim', contributions: 198 },
    { name: 'Lisa Anderson', contributions: 176 },
  ],
};

// Mock Audit Log Data
export interface AuditLogEntry {
  id: string;
  user: string;
  action: string;
  resource: string;
  timestamp: Date;
  severity: 'info' | 'warning' | 'critical';
  details: string;
}

export const mockAuditLogs: AuditLogEntry[] = [
  {
    id: '1',
    user: 'Sarah Chen',
    action: 'Document Created',
    resource: 'Q4 Product Roadmap',
    timestamp: new Date(),
    severity: 'info',
    details: 'Created new document in Product Design workspace',
  },
  {
    id: '2',
    user: 'Michael Rodriguez',
    action: 'Permission Changed',
    resource: 'API Documentation v2.0',
    timestamp: new Date(Date.now() - 1800000),
    severity: 'warning',
    details: 'Changed viewer permissions to editor for 3 users',
  },
  {
    id: '3',
    user: 'Emily Watson',
    action: 'Document Exported',
    resource: 'Brand Guidelines 2026',
    timestamp: new Date(Date.now() - 3600000),
    severity: 'info',
    details: 'Exported document as PDF',
  },
  {
    id: '4',
    user: 'Admin System',
    action: 'Security Alert',
    resource: 'Multiple Failed Logins',
    timestamp: new Date(Date.now() - 7200000),
    severity: 'critical',
    details: '5 failed login attempts from IP 192.168.1.100',
  },
];
