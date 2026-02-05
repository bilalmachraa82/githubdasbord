export interface Repository {
  id: string;
  name: string;
  url: string;
  description: string;
  classification: string;
  isArchived: boolean;
  kanbanColumn: string;
  actionCategory: string;
  
  deploymentReadiness: number;
  deploymentChecklist: any;
  
  priorityScore: number;
  quickWinScore: number;
  roiScore: number;
  profitPotentialScore: number;
  
  maturityScore: number;
  maturityBreakdown: any;
  
  effortWeeks: number;
  riskLevel: string;
  
  segments: any;
  jobToBeDone: string;
  setupFeeMin: number;
  setupFeeMax: number;
  maintenanceMonthlyMin: number;
  maintenanceMonthlyMax: number;
  risks: any;
  
  inventory: any;
  technical: any;
  recommendations: any;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface KanbanColumn {
  id: string;
  title: string;
  repos: Repository[];
}

export interface MaturityCategory {
  name: string;
  score: number;
  maxScore: number;
}

export interface MarketSegment {
  name: string;
  count: number;
}
