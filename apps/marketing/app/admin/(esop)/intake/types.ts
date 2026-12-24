export type ContactStatus = "new" | "in-progress" | "responded" | "closed";

export type JobApplicationStatus =
  | "new"
  | "reviewing"
  | "interview-scheduled"
  | "rejected"
  | "hired";

export type TabKey =
  | "contacts"
  | "payments"
  | "check"
  | "applications"
  | "signups";

export interface ContactRow {
  _id: string;
  contactType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  interest?: string;
  message: string;
  source?: string;
  status?: ContactStatus;
  createdAt: number;
  adminNotes?: Array<{ id: string; text: string; createdAt: number }>;
}

export interface PaymentRow {
  _id: string;
  companyName: string;
  applicantEmail: string;
  status: "awaiting_payment" | "paid";
  amountTotal?: number;
  currency?: string;
  paidAt?: number;
  createdAt: number;
}

export interface CheckSummary {
  total: number;
  passCount: number;
  conversationCount: number;
  failCount: number;
  byRole: Record<string, number>;
  byIndustry: Record<string, number>;
  byFailReason: Record<string, number>;
  recent: Array<{
    _id: string;
    role: string;
    professionalType?: string;
    industry: string;
    result: "pass" | "conversation" | string[];
    createdAt: number;
  }>;
}

export interface JobApplicationRow {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  otherPosition?: string;
  resumeUrl?: string;
  status?: JobApplicationStatus;
  createdAt: number;
}

export interface EarlyAccessRow {
  _id: string;
  email: string;
  source?: string;
  createdAt: number;
}

export interface NotifySignupRow {
  _id: string;
  email: string;
  sourcePage: string;
  createdAt: number;
}

export interface CommPrefRow {
  _id: string;
  email?: string;
  phone?: string;
  marketingEmail: boolean;
  marketingSms: boolean;
  educational: boolean;
  opportunities: boolean;
  withdrawnChannels?: string[];
  updatedAt: number;
}

export interface IntakeClientProps {
  contacts: ContactRow[];
  payments: PaymentRow[];
  checkSummary: CheckSummary | null;
  applications: JobApplicationRow[];
  earlyAccess: EarlyAccessRow[];
  notifySignups: NotifySignupRow[];
  commPrefs: CommPrefRow[];
  warnings: string[];
}
