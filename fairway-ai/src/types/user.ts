export type SubscriptionTier = 'free' | 'premium' | 'elite';

export type ClubType = 'driver' | 'wood' | 'hybrid' | 'iron' | 'wedge' | 'putter';

export interface Club {
  id: string;
  name: string;
  type: ClubType;
  avgDistanceYards: number;
  loftDegrees?: number;
  sortOrder: number;
}

export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  handicapIndex: number;
  homeCourseId?: string;
  subscriptionTier: SubscriptionTier;
  createdAt: string;
}

export interface UserStats {
  roundsPlayed: number;
  averageScore: number;
  scoringAverage: number;
  fairwayHitPercentage: number;
  girPercentage: number;
  puttsPerRound: number;
  eagleCount: number;
  birdieCount: number;
  parCount: number;
  bogeyCount: number;
  doubleBogeyPlusCount: number;
  bestRoundScore: number;
  bestRoundCourse?: string;
}
