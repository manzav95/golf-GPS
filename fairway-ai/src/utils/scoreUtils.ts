export function getScoreLabel(score: number, par: number): string {
  const diff = score - par;
  if (diff <= -2) return 'Eagle';
  if (diff === -1) return 'Birdie';
  if (diff === 0) return 'Par';
  if (diff === 1) return 'Bogey';
  if (diff === 2) return 'Double';
  if (diff === 3) return 'Triple';
  return `+${diff}`;
}

export function getScoreColor(score: number, par: number, colors: {
  score: { eagle: string; birdie: string; par: string; bogey: string; double: string; triple: string };
}): string {
  const diff = score - par;
  if (diff <= -2) return colors.score.eagle;
  if (diff === -1) return colors.score.birdie;
  if (diff === 0) return colors.score.par;
  if (diff === 1) return colors.score.bogey;
  if (diff === 2) return colors.score.double;
  return colors.score.triple;
}

export function formatHandicap(handicap: number): string {
  if (handicap === 0) return 'Scratch';
  if (handicap < 0) return `+${Math.abs(handicap).toFixed(1)}`;
  return handicap.toFixed(1);
}

export function formatScoreToPar(score: number, par: number): string {
  const diff = score - par;
  if (diff === 0) return 'E';
  if (diff > 0) return `+${diff}`;
  return `${diff}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function getScoreDistribution(scores: Array<{ score: number | null; holeNumber: number }>, pars: number[]): {
  eagles: number;
  birdies: number;
  pars: number;
  bogeys: number;
  doubles: number;
  worse: number;
} {
  const result = { eagles: 0, birdies: 0, pars: 0, bogeys: 0, doubles: 0, worse: 0 };
  scores.forEach((s, i) => {
    if (s.score === null) return;
    const diff = s.score - pars[i];
    if (diff <= -2) result.eagles++;
    else if (diff === -1) result.birdies++;
    else if (diff === 0) result.pars++;
    else if (diff === 1) result.bogeys++;
    else if (diff === 2) result.doubles++;
    else result.worse++;
  });
  return result;
}
