import { User, UserStats, Club } from '../types/user';

export const mockUser: User = {
  id: 'user-001',
  email: 'tyler@fairwayai.com',
  username: 'tylergolf',
  displayName: 'Tyler Morgan',
  handicapIndex: 8.4,
  homeCourseId: 'course-001',
  subscriptionTier: 'premium',
  createdAt: '2024-03-15T10:00:00Z',
};

export const mockUserStats: UserStats = {
  roundsPlayed: 47,
  averageScore: 80.3,
  scoringAverage: 8.3,
  fairwayHitPercentage: 62.4,
  girPercentage: 48.8,
  puttsPerRound: 31.2,
  eagleCount: 2,
  birdieCount: 89,
  parCount: 312,
  bogeyCount: 228,
  doubleBogeyPlusCount: 64,
  bestRoundScore: 72,
  bestRoundCourse: 'Pebble Beach Golf Links',
};

export const mockClubs: Club[] = [
  { id: 'club-01', name: 'Driver',  type: 'driver',  avgDistanceYards: 268, loftDegrees: 9,   sortOrder: 1 },
  { id: 'club-02', name: '3 Wood',  type: 'wood',    avgDistanceYards: 240, loftDegrees: 15,  sortOrder: 2 },
  { id: 'club-03', name: '5 Wood',  type: 'wood',    avgDistanceYards: 220, loftDegrees: 18,  sortOrder: 3 },
  { id: 'club-04', name: '4 Hybrid',type: 'hybrid',  avgDistanceYards: 205, loftDegrees: 22,  sortOrder: 4 },
  { id: 'club-05', name: '4 Iron',  type: 'iron',    avgDistanceYards: 190, loftDegrees: 24,  sortOrder: 5 },
  { id: 'club-06', name: '5 Iron',  type: 'iron',    avgDistanceYards: 178, loftDegrees: 27,  sortOrder: 6 },
  { id: 'club-07', name: '6 Iron',  type: 'iron',    avgDistanceYards: 168, loftDegrees: 30,  sortOrder: 7 },
  { id: 'club-08', name: '7 Iron',  type: 'iron',    avgDistanceYards: 155, loftDegrees: 34,  sortOrder: 8 },
  { id: 'club-09', name: '8 Iron',  type: 'iron',    avgDistanceYards: 143, loftDegrees: 38,  sortOrder: 9 },
  { id: 'club-10', name: '9 Iron',  type: 'iron',    avgDistanceYards: 130, loftDegrees: 42,  sortOrder: 10 },
  { id: 'club-11', name: 'PW',      type: 'wedge',   avgDistanceYards: 118, loftDegrees: 46,  sortOrder: 11 },
  { id: 'club-12', name: 'GW',      type: 'wedge',   avgDistanceYards: 105, loftDegrees: 50,  sortOrder: 12 },
  { id: 'club-13', name: 'SW',      type: 'wedge',   avgDistanceYards: 88,  loftDegrees: 56,  sortOrder: 13 },
  { id: 'club-14', name: 'LW',      type: 'wedge',   avgDistanceYards: 72,  loftDegrees: 60,  sortOrder: 14 },
  { id: 'club-15', name: 'Putter',  type: 'putter',  avgDistanceYards: 0,   loftDegrees: 3.5, sortOrder: 15 },
];

export const mockHandicapHistory = [
  { date: '2024-01', handicap: 11.2 },
  { date: '2024-02', handicap: 10.8 },
  { date: '2024-03', handicap: 10.1 },
  { date: '2024-04', handicap: 9.7 },
  { date: '2024-05', handicap: 9.4 },
  { date: '2024-06', handicap: 9.8 },
  { date: '2024-07', handicap: 9.2 },
  { date: '2024-08', handicap: 8.9 },
  { date: '2024-09', handicap: 8.6 },
  { date: '2024-10', handicap: 8.8 },
  { date: '2024-11', handicap: 8.5 },
  { date: '2024-12', handicap: 8.4 },
];
