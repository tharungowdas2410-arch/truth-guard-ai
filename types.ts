
export interface CounterNarratives {
  general: string;
  youth: string;
  technical: string;
}

export interface VerificationResult {
  claim: string;
  category: string;
  verdict: string;
  confidence: number;
  credibilityScore: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  keyFindings: string[];
  counterNarratives: CounterNarratives;
}

export type VerificationCategory = 'health' | 'election';
