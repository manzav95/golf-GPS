import { HoleLayout } from '../types/course';

// SVG ViewBox: 200 wide x 420 tall (portrait)
// Tee box: near bottom (~y 360–380)
// Green: near top (~y 20–60)

const hole1: HoleLayout = {
  id: 'hole-001-1',
  holeNumber: 1,
  par: 4,
  handicapStroke: 7,
  yardageBlack: 434,
  yardageBlue: 416,
  yardageWhite: 384,
  yardageRed: 322,
  teeBox: { x: 82, y: 358, width: 36, height: 22 },
  fairwayPath: 'M 70 360 C 60 310 55 270 65 230 C 75 190 90 160 100 120 C 110 160 125 190 135 230 C 145 270 140 310 130 360 Z',
  greenPath: 'M 85 28 C 82 22 90 18 100 16 C 110 14 122 18 120 26 C 118 34 115 40 100 42 C 85 44 80 38 85 28 Z',
  pinPosition: { x: 100, y: 30 },
  bunkers: [
    { cx: 72, cy: 190, rx: 10, ry: 7, rotate: -15 },
    { cx: 130, cy: 165, rx: 9, ry: 6, rotate: 20 },
    { cx: 92, cy: 50, rx: 8, ry: 6, rotate: 0 },
  ],
  waterHazards: [],
  trees: [
    { cx: 45, cy: 300, r: 10 },
    { cx: 38, cy: 260, r: 8 },
    { cx: 50, cy: 220, r: 9 },
    { cx: 158, cy: 280, r: 11 },
    { cx: 162, cy: 240, r: 9 },
    { cx: 155, cy: 200, r: 8 },
  ],
  yardageMarkers: [
    { yardage: 250, x: 100, y: 155 },
    { yardage: 200, x: 100, y: 200 },
    { yardage: 150, x: 100, y: 248 },
    { yardage: 100, x: 100, y: 296 },
  ],
  description: 'A welcoming opener with a gentle dogleg right',
};

const hole2: HoleLayout = {
  id: 'hole-001-2',
  holeNumber: 2,
  par: 5,
  handicapStroke: 3,
  yardageBlack: 556,
  yardageBlue: 532,
  yardageWhite: 498,
  yardageRed: 424,
  teeBox: { x: 82, y: 358, width: 36, height: 22 },
  fairwayPath: 'M 65 360 C 55 310 50 265 58 225 C 70 185 95 175 100 150 C 105 175 130 185 142 225 C 150 265 145 310 135 360 Z',
  greenPath: 'M 88 26 C 84 20 94 14 102 14 C 112 14 120 20 118 30 C 116 40 108 44 100 44 C 90 44 84 36 88 26 Z',
  pinPosition: { x: 102, y: 28 },
  bunkers: [
    { cx: 68, cy: 220, rx: 12, ry: 8, rotate: -20 },
    { cx: 136, cy: 220, rx: 11, ry: 7, rotate: 25 },
    { cx: 88, cy: 45, rx: 9, ry: 6, rotate: -10 },
    { cx: 115, cy: 42, rx: 8, ry: 6, rotate: 10 },
  ],
  waterHazards: [
    {
      points: [],
      isEllipse: true,
      cx: 100,
      cy: 300,
      rx: 28,
      ry: 16,
    },
  ],
  trees: [
    { cx: 40, cy: 320, r: 10 },
    { cx: 35, cy: 280, r: 9 },
    { cx: 45, cy: 240, r: 11 },
    { cx: 160, cy: 310, r: 10 },
    { cx: 165, cy: 270, r: 9 },
    { cx: 158, cy: 230, r: 8 },
    { cx: 42, cy: 175, r: 8 },
    { cx: 162, cy: 175, r: 9 },
  ],
  yardageMarkers: [
    { yardage: 300, x: 100, y: 128 },
    { yardage: 250, x: 100, y: 168 },
    { yardage: 200, x: 100, y: 210 },
    { yardage: 150, x: 100, y: 252 },
    { yardage: 100, x: 100, y: 294 },
  ],
  description: 'Long par 5 with a pond crossing near the tee area',
};

const hole3: HoleLayout = {
  id: 'hole-001-3',
  holeNumber: 3,
  par: 3,
  handicapStroke: 17,
  yardageBlack: 178,
  yardageBlue: 162,
  yardageWhite: 142,
  yardageRed: 112,
  teeBox: { x: 82, y: 340, width: 36, height: 22 },
  fairwayPath: 'M 72 342 C 68 310 70 280 78 250 C 86 220 90 180 92 140 C 96 120 104 120 108 140 C 110 180 114 220 122 250 C 130 280 132 310 128 342 Z',
  greenPath: 'M 82 44 C 78 36 84 28 96 26 C 108 24 120 30 122 40 C 124 50 118 58 104 60 C 90 62 82 52 82 44 Z',
  pinPosition: { x: 100, y: 42 },
  bunkers: [
    { cx: 78, cy: 55, rx: 12, ry: 8, rotate: -30 },
    { cx: 118, cy: 48, rx: 10, ry: 7, rotate: 20 },
    { cx: 100, cy: 68, rx: 14, ry: 7, rotate: 0 },
  ],
  waterHazards: [
    {
      points: [
        { x: 55, y: 180 }, { x: 75, y: 170 }, { x: 90, y: 175 },
        { x: 88, y: 200 }, { x: 65, y: 210 }, { x: 50, y: 200 },
      ],
    },
  ],
  trees: [
    { cx: 40, cy: 280, r: 10 },
    { cx: 45, cy: 250, r: 9 },
    { cx: 160, cy: 290, r: 11 },
    { cx: 162, cy: 260, r: 8 },
  ],
  yardageMarkers: [
    { yardage: 150, x: 100, y: 178 },
    { yardage: 100, x: 100, y: 232 },
  ],
  description: 'Short but treacherous par 3 over water',
};

const hole4: HoleLayout = {
  id: 'hole-001-4',
  holeNumber: 4,
  par: 4,
  handicapStroke: 11,
  yardageBlack: 395,
  yardageBlue: 372,
  yardageWhite: 348,
  yardageRed: 300,
  teeBox: { x: 82, y: 358, width: 36, height: 22 },
  fairwayPath: 'M 68 360 C 62 315 60 275 68 240 C 78 205 100 195 105 170 C 112 195 126 200 138 235 C 148 268 146 314 138 360 Z',
  greenPath: 'M 90 30 C 86 22 96 16 106 18 C 116 20 122 28 118 38 C 114 48 106 52 98 50 C 90 48 86 40 90 30 Z',
  pinPosition: { x: 104, y: 34 },
  bunkers: [
    { cx: 80, cy: 210, rx: 10, ry: 7, rotate: -10 },
    { cx: 120, cy: 200, rx: 11, ry: 7, rotate: 15 },
    { cx: 95, cy: 46, rx: 9, ry: 6, rotate: 0 },
    { cx: 112, cy: 44, rx: 7, ry: 5, rotate: 0 },
  ],
  waterHazards: [],
  trees: [
    { cx: 42, cy: 320, r: 9 },
    { cx: 38, cy: 290, r: 10 },
    { cx: 44, cy: 260, r: 8 },
    { cx: 155, cy: 325, r: 10 },
    { cx: 160, cy: 295, r: 9 },
    { cx: 158, cy: 265, r: 8 },
    { cx: 48, cy: 165, r: 9 },
    { cx: 155, cy: 160, r: 10 },
  ],
  yardageMarkers: [
    { yardage: 200, x: 100, y: 196 },
    { yardage: 150, x: 100, y: 244 },
    { yardage: 100, x: 100, y: 292 },
  ],
  description: 'Dogleg left with two fairway bunkers guarding the corner',
};

const hole7: HoleLayout = {
  id: 'hole-001-7',
  holeNumber: 7,
  par: 3,
  handicapStroke: 15,
  yardageBlack: 106,
  yardageBlue: 94,
  yardageWhite: 78,
  yardageRed: 66,
  teeBox: { x: 82, y: 350, width: 36, height: 22 },
  fairwayPath: 'M 76 352 C 72 320 74 288 80 258 C 86 228 90 200 92 168 C 96 148 104 148 108 168 C 110 200 114 228 120 258 C 126 288 128 320 124 352 Z',
  greenPath: 'M 80 52 C 76 42 84 32 98 30 C 114 28 124 36 124 46 C 124 58 116 66 102 66 C 88 66 80 62 80 52 Z',
  pinPosition: { x: 100, y: 48 },
  bunkers: [
    { cx: 76, cy: 58, rx: 14, ry: 9, rotate: -20 },
    { cx: 122, cy: 54, rx: 13, ry: 8, rotate: 15 },
    { cx: 78, cy: 72, rx: 10, ry: 7, rotate: -10 },
    { cx: 124, cy: 70, rx: 10, ry: 6, rotate: 10 },
  ],
  waterHazards: [
    {
      points: [],
      isEllipse: true,
      cx: 100,
      cy: 130,
      rx: 38,
      ry: 22,
    },
  ],
  trees: [
    { cx: 36, cy: 300, r: 8 },
    { cx: 40, cy: 270, r: 9 },
    { cx: 164, cy: 310, r: 9 },
    { cx: 162, cy: 280, r: 8 },
  ],
  yardageMarkers: [
    { yardage: 100, x: 100, y: 230 },
  ],
  description: 'Famous par 3 downhill to a cliffside green',
};

export const mockHoles: HoleLayout[] = [
  hole1, hole2, hole3, hole4,
  { ...hole1, id: 'hole-001-5', holeNumber: 5, par: 5, handicapStroke: 1, yardageBlack: 572, description: 'Long par 5 playing into the prevailing wind' },
  { ...hole2, id: 'hole-001-6', holeNumber: 6, par: 4, handicapStroke: 9, yardageBlack: 418, description: 'Uphill approach to a small elevated green' },
  hole7,
  { ...hole4, id: 'hole-001-8', holeNumber: 8, par: 4, handicapStroke: 5, yardageBlack: 428, description: 'Tree-lined dogleg with a bunker-protected green' },
  { ...hole1, id: 'hole-001-9', holeNumber: 9, par: 4, handicapStroke: 13, yardageBlack: 392, description: 'Finishing hole of the front nine with a generous landing area' },
  { ...hole2, id: 'hole-001-10', holeNumber: 10, par: 5, handicapStroke: 2, yardageBlack: 548, description: 'Back nine opener, reachable in two for long hitters' },
  { ...hole4, id: 'hole-001-11', holeNumber: 11, par: 4, handicapStroke: 8, yardageBlack: 410, description: 'Demanding mid-iron approach over a fronting bunker' },
  { ...hole3, id: 'hole-001-12', holeNumber: 12, par: 3, handicapStroke: 16, yardageBlack: 155, description: 'Tricky short par 3 with swirling winds' },
  { ...hole1, id: 'hole-001-13', holeNumber: 13, par: 4, handicapStroke: 6, yardageBlack: 440, description: 'Long par 4 requiring a precise drive to a narrow fairway' },
  { ...hole2, id: 'hole-001-14', holeNumber: 14, par: 5, handicapStroke: 4, yardageBlack: 560, description: 'Slight dogleg with water guarding the right side' },
  { ...hole3, id: 'hole-001-15', holeNumber: 15, par: 3, handicapStroke: 18, yardageBlack: 165, description: 'All-carry par 3 over natural terrain' },
  { ...hole4, id: 'hole-001-16', holeNumber: 16, par: 4, handicapStroke: 10, yardageBlack: 388, description: 'Birdie opportunity with a wide landing area' },
  { ...hole1, id: 'hole-001-17', holeNumber: 17, par: 4, handicapStroke: 14, yardageBlack: 404, description: 'Penultimate hole with an island bunker complex' },
  { ...hole1, id: 'hole-001-18', holeNumber: 18, par: 5, handicapStroke: 12, yardageBlack: 542, description: 'Grand finishing hole with the clubhouse in view' },
];

export function getHoleByNumber(holeNumber: number): HoleLayout | undefined {
  return mockHoles.find(h => h.holeNumber === holeNumber);
}
