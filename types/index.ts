export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  source: 'online' | 'offline' | 'referral' | 'other';
  status: 'new' | 'contacted' | 'interested' | 'negotiating' | 'signed' | 'lost';
  budget?: number;
  houseType?: string;
  area?: number;
  tags: string[];
  intentScore?: number;
  aiProfile?: CustomerAIProfile;
  createdAt: string;
  updatedAt: string;
  lastContactAt?: string;
}

export interface CustomerAIProfile {
  summary: string;
  preferences: string[];
  concerns: string[];
  suggestedApproach: string;
  estimatedBudget: string;
  decisionTimeline: string;
}

export interface FollowUp {
  id: string;
  customerId: string;
  customer?: Customer;
  type: 'call' | 'wechat' | 'meeting' | 'visit' | 'other';
  content: string;
  summary?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  nextAction?: string;
  nextFollowUpAt?: string;
  createdBy: string;
  createdAt: string;
}

export interface Project {
  id: string;
  customerId: string;
  customer?: Customer;
  name: string;
  address: string;
  area: number;
  budget: number;
  status: 'planning' | 'designing' | 'materials' | 'construction' | 'inspection' | 'completed';
  startDate?: string;
  endDate?: string;
  progress: number;
  phases: ProjectPhase[];
  materials: Material[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectPhase {
  id: string;
  name: string;
  status: 'pending' | 'in_progress' | 'completed';
  startDate?: string;
  endDate?: string;
  progress: number;
  tasks: Task[];
}

export interface Task {
  id: string;
  name: string;
  completed: boolean;
  assignedTo?: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  supplier?: string;
  status: 'pending' | 'ordered' | 'delivered';
}

export interface Contract {
  id: string;
  projectId: string;
  project?: Project;
  customerId: string;
  customer?: Customer;
  contractNo: string;
  amount: number;
  signedAt?: string;
  startDate?: string;
  endDate?: string;
  paymentTerms: PaymentTerm[];
  status: 'draft' | 'sent' | 'signed' | 'active' | 'completed' | 'cancelled';
  fileUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentTerm {
  id: string;
  stage: string;
  percentage: number;
  amount: number;
  dueDate?: string;
  paidAt?: string;
  status: 'pending' | 'paid' | 'overdue';
}

export interface DashboardStats {
  totalCustomers: number;
  newCustomersThisMonth: number;
  activeProjects: number;
  totalContracts: number;
  contractAmountThisMonth: number;
  pendingFollowUps: number;
  conversionRate: number;
}

export interface AISuggestion {
  type: 'follow_up' | 'risk' | 'opportunity' | 'general';
  title: string;
  description: string;
  customerId?: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
}
