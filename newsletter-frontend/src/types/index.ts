export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'admin' | 'user';
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface List {
  id: string;
  name: string;
  organizationId: string;
  customFields: Record<string, string> | null;
  createdAt: string;
  updatedAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  organizationId: string;
  customFields: Record<string, string> | null;
  createdAt: string;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  subject: string;
  content: string;
  targetUrl?: string;
  listId: string;
  organizationId: string;
  opened: number;
  createdAt: string;
  list?: List;
  organization?: Organization;
}

export interface CampaignStats {
  campaignId: string;
  clicks: number;
  opens: number;
  uniqueSubscribers: number;
}

export interface ClickStat {
  id: string;
  campaignId: string;
  link: string;
  clickCount: number;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: {
    sub: string;
    email: string;
    role: string;
    organizationId?: string;
  };
}

export interface CsvImportResult {
  totalCsvRows: number;
  alreadyExisted: number;
  newlyAdded: number;
  skipped: number;
  message: string;
}

export interface SegmentResult {
  total: number;
  filters: Record<string, string>;
  data: Subscriber[];
}

export interface SendResult {
  campaignId: string;
  message: string;
  totalSubscribers: number;
  queued: number;
}

export interface QueueHealth {
  [queue: string]: {
    waiting: number;
    active: number;
    completed: number;
    failed: number;
  };
}
