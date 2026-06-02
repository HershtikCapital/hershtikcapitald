export type ActiveTab = 'home' | 'strategy' | 'about' | 'contact';

export interface ProjectAsset {
  id: string;
  title: string;
  type: 'growth' | 'cashflow'; // Capital Growth or Cash Flow
  market: 'nashville' | 'dfw'; // Nashville or Dallas-Fort Worth
  status: 'active-development' | 'stabilized-asset';
  description: string;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  purchaseEstimate: string;
  projectedReturn: string;
  occupancyRate?: string;
  completionYear: string;
}

export interface InvestorSubmission {
  fullName: string;
  email: string;
  phone: string;
  linkedIn?: string;
  investorStatus: 'accredited' | 'qualified-purchaser' | 'non-accredited';
  investmentRange: string;
  areasOfInterest: string[];
  message: string;
  submittedAt: string;
}
