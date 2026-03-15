
export interface DiseaseAnalysis {
  status: 'healthy' | 'diseased' | 'invalid';
  diseaseName?: string;
  confidence: number;
  causes?: string[];
  treatments?: string[];
  preventions?: string[];
  summary: string;
}

export interface PostHarvestTip {
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  farmer: string;
  price: string;
  image: string;
  location: string;
}
