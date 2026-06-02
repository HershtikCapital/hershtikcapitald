import { ProjectAsset } from './types';

// Let's reference the exact public image paths generated from our tool runs
export const IMAGE_PATHS = {
  luxuryModernHome: '/src/assets/images/luxury_modern_home_1780329800249.png',
  nashvilleResidence: '/src/assets/images/nashville_residence_1780329814840.png',
  dallasResidence: '/src/assets/images/dallas_residence_1780329828542.png',
  executiveWorkspace: '/src/assets/images/executive_workspace_1780329850340.png',
};

export const REAL_ESTATE_ASSETS: ProjectAsset[] = [
  {
    id: 'proj-1',
    title: 'The Belle Meade Estate',
    type: 'growth',
    market: 'nashville',
    status: 'active-development',
    description: 'A custom, upscale contemporary single-family residence featuring high-end architectural finishes, architectural steel panels, and dual terrace balconies located in Nashvilles most prestigious enclave.',
    imageUrl: IMAGE_PATHS.nashvilleResidence,
    bedrooms: 5,
    bathrooms: 5.5,
    squareFeet: 5450,
    purchaseEstimate: '$2,450,000',
    projectedReturn: '22.4% Target IRR',
    completionYear: '2026',
  },
  {
    id: 'proj-2',
    title: 'East Preston Crest',
    type: 'growth',
    market: 'dfw',
    status: 'active-development',
    description: 'A modern state-of-the-art transitional single-family home in Dallas, representing our capital growth strategy through surgical teardown and ground-up luxury development.',
    imageUrl: IMAGE_PATHS.dallasResidence,
    bedrooms: 4,
    bathrooms: 4.5,
    squareFeet: 4200,
    purchaseEstimate: '$1,890,000',
    projectedReturn: '19.8% Target IRR',
    completionYear: '2026',
  },
  {
    id: 'asset-1',
    title: 'The Green Hills Residence',
    type: 'cashflow',
    market: 'nashville',
    status: 'stabilized-asset',
    description: 'Premium modern-suburban craftsman residence fully leased to executive-level tenants. Acquired below replacement cost to deliver high cash-on-cash yield and long-term capital preservation.',
    imageUrl: IMAGE_PATHS.luxuryModernHome,
    bedrooms: 4,
    bathrooms: 3.5,
    squareFeet: 3600,
    purchaseEstimate: '$1,250,000',
    projectedReturn: '7.8% Dividend Yield',
    occupancyRate: '100% Leased',
    completionYear: '2024',
  },
  {
    id: 'asset-2',
    title: 'Plano Legacy Villa',
    type: 'cashflow',
    market: 'dfw',
    status: 'stabilized-asset',
    description: 'Stabilized modern rental property in high-demand corporate relocation submarket of DFW. Exceptionally low-maintenance design engineered with durable upscale finishes.',
    imageUrl: IMAGE_PATHS.luxuryModernHome, // Reusing luxury modern home as requested, fully single-family
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 3150,
    purchaseEstimate: '$820,000',
    projectedReturn: '8.2% Dividend Yield',
    occupancyRate: '100% Leased',
    completionYear: '2025',
  }
];
