export type RoundStatus = 'in_progress' | 'completed' | 'abandoned';
export type TeeColor = 'black' | 'blue' | 'white' | 'gold' | 'red';

export interface HoleScore {
  holeNumber: number;
  score: number | null;
  putts: number | null;
  fairwayHit: boolean | null;
  gir: boolean | null;
  penalties: number;
  upAndDown: boolean | null;
  sandSave: boolean | null;
  driveDistance: number | null;
  notes?: string;
}

export interface Round {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  courseCity: string;
  teeColor: TeeColor;
  startedAt: string;
  completedAt?: string;
  status: RoundStatus;
  totalScore?: number;
  totalPutts?: number;
  fairwaysHit?: number;
  greensInRegulation?: number;
  penalties?: number;
  differential?: number;
  scores: HoleScore[];
  weatherConditions?: {
    temp: number;
    windSpeed: number;
    windDirection: string;
    conditions: string;
  };
  notes?: string;
}

export interface RoundSummaryStats {
  totalScore: number;
  scoreToPar: number;
  totalPutts: number;
  fairwaysHit: number;
  totalFairways: number;
  fairwayPercentage: number;
  gir: number;
  totalGIR: number;
  girPercentage: number;
  penalties: number;
  eagles: number;
  birdies: number;
  pars: number;
  bogeys: number;
  doubles: number;
  triples: number;
  averageScore: number;
  bestHole: number;
  worstHole: number;
  differential: number;
}
