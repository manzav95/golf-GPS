export interface Course {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  courseRating: number;
  slopeRating: number;
  par: number;
  yardageTotal: number;
  holeCount: number;
  imageUrl: string;
  thumbnailUrl: string;
  isPublic: boolean;
  greenFeeRange: string;
  phone?: string;
  website?: string;
  isSaved?: boolean;
  distanceMiles?: number;
}

export type HoleFeatureType = 'fairway' | 'green' | 'bunker' | 'water' | 'rough' | 'tee' | 'tree';

export interface HolePoint {
  x: number;
  y: number;
}

export interface HoleBunker {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate?: number;
}

export interface HoleWater {
  points: HolePoint[];
  isEllipse?: boolean;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
}

export interface HoleTree {
  cx: number;
  cy: number;
  r: number;
}

export interface HoleLayout {
  id: string;
  holeNumber: number;
  par: number;
  handicapStroke: number;
  yardageBlack: number;
  yardageBlue: number;
  yardageWhite: number;
  yardageRed: number;
  // SVG coordinate space: viewBox 0 0 200 400 (portrait)
  // Tee near bottom (y ~340-380), green near top (y ~20-60)
  teeBox: { x: number; y: number; width: number; height: number };
  fairwayPath: string; // SVG path string (bezier curves)
  greenPath: string;   // SVG path string for green outline
  pinPosition: HolePoint;
  bunkers: HoleBunker[];
  waterHazards: HoleWater[];
  trees: HoleTree[];
  yardageMarkers: Array<{
    yardage: number;
    x: number;
    y: number;
  }>;
  doglegs?: Array<{ x: number; y: number }>;
  description?: string;
}

export interface Hole extends HoleLayout {
  courseId: string;
}
