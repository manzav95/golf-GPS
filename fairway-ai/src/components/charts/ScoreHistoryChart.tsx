import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { useTheme } from '../../hooks/useTheme';

interface ScoreHistoryChartProps {
  scores: number[];
  labels: string[];
  par?: number;
  height?: number;
}

export function ScoreHistoryChart({ scores, labels, par = 72, height = 180 }: ScoreHistoryChartProps) {
  const theme = useTheme();
  const { colors } = theme;
  const screenW = Dimensions.get('window').width;
  const width = screenW - 32;

  if (scores.length === 0) return null;

  const paddingLeft = 40;
  const paddingRight = 16;
  const paddingTop = 16;
  const paddingBottom = 32;
  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const minScore = Math.min(...scores) - 2;
  const maxScore = Math.max(...scores) + 2;
  const range = maxScore - minScore;

  const getX = (i: number) => paddingLeft + (i / (scores.length - 1)) * chartW;
  const getY = (s: number) => paddingTop + chartH - ((s - minScore) / range) * chartH;

  // Build smooth bezier path
  let linePath = '';
  let areaPath = '';
  scores.forEach((s, i) => {
    const x = getX(i);
    const y = getY(s);
    if (i === 0) {
      linePath += `M ${x} ${y}`;
      areaPath += `M ${x} ${height - paddingBottom} L ${x} ${y}`;
    } else {
      const prevX = getX(i - 1);
      const prevY = getY(scores[i - 1]);
      const cpX = (prevX + x) / 2;
      linePath += ` C ${cpX} ${prevY}, ${cpX} ${y}, ${x} ${y}`;
      areaPath += ` C ${cpX} ${prevY}, ${cpX} ${y}, ${x} ${y}`;
    }
  });
  // Close area path
  const lastX = getX(scores.length - 1);
  areaPath += ` L ${lastX} ${height - paddingBottom} Z`;

  // Par line
  const parY = getY(par);

  return (
    <View>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.brand.primary} stopOpacity="0.3" />
            <Stop offset="1" stopColor={colors.brand.primary} stopOpacity="0.0" />
          </LinearGradient>
        </Defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = paddingTop + chartH * t;
          const val = Math.round(maxScore - t * range);
          return (
            <React.Fragment key={i}>
              <Line
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                stroke={colors.border.subtle}
                strokeWidth={1}
                strokeDasharray="4,4"
              />
              <SvgText
                x={paddingLeft - 6}
                y={y + 4}
                fontSize={9}
                fill={colors.text.tertiary}
                textAnchor="end"
              >
                {val}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* Par line */}
        {par >= minScore && par <= maxScore && (
          <Line
            x1={paddingLeft}
            y1={parY}
            x2={width - paddingRight}
            y2={parY}
            stroke={colors.text.tertiary}
            strokeWidth={1}
            strokeDasharray="6,3"
          />
        )}

        {/* Area fill */}
        <Path d={areaPath} fill="url(#scoreGrad)" />

        {/* Line */}
        <Path
          d={linePath}
          stroke={colors.brand.primary}
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {scores.map((s, i) => (
          <React.Fragment key={i}>
            <Circle
              cx={getX(i)}
              cy={getY(s)}
              r={4}
              fill={colors.background.primary}
              stroke={colors.brand.primary}
              strokeWidth={2}
            />
          </React.Fragment>
        ))}

        {/* X-axis labels */}
        {labels.map((label, i) => (
          <SvgText
            key={i}
            x={getX(i)}
            y={height - 4}
            fontSize={9}
            fill={colors.text.tertiary}
            textAnchor="middle"
          >
            {label}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}
