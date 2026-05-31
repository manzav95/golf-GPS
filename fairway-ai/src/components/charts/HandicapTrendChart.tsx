import React from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '../../hooks/useTheme';

interface HandicapTrendChartProps {
  data: Array<{ date: string; handicap: number }>;
  height?: number;
}

export function HandicapTrendChart({ data, height = 160 }: HandicapTrendChartProps) {
  const theme = useTheme();
  const { colors } = theme;
  const screenW = Dimensions.get('window').width;
  const width = screenW - 64;

  if (data.length === 0) return null;

  const paddingLeft = 36;
  const paddingRight = 12;
  const paddingTop = 12;
  const paddingBottom = 28;
  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const handicaps = data.map(d => d.handicap);
  const minH = Math.min(...handicaps) - 1;
  const maxH = Math.max(...handicaps) + 1;
  const range = maxH - minH;

  const getX = (i: number) => paddingLeft + (i / (data.length - 1)) * chartW;
  const getY = (h: number) => paddingTop + chartH - ((h - minH) / range) * chartH;

  let linePath = '';
  let areaPath = '';
  data.forEach((d, i) => {
    const x = getX(i);
    const y = getY(d.handicap);
    if (i === 0) {
      linePath += `M ${x} ${y}`;
      areaPath += `M ${x} ${height - paddingBottom} L ${x} ${y}`;
    } else {
      const prevX = getX(i - 1);
      const prevY = getY(data[i - 1].handicap);
      const cpX = (prevX + x) / 2;
      linePath += ` C ${cpX} ${prevY}, ${cpX} ${y}, ${x} ${y}`;
      areaPath += ` C ${cpX} ${prevY}, ${cpX} ${y}, ${x} ${y}`;
    }
  });
  areaPath += ` L ${getX(data.length - 1)} ${height - paddingBottom} Z`;

  const labelStep = Math.ceil(data.length / 6);

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id="hcapGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.brand.secondary} stopOpacity="0.25" />
          <Stop offset="1" stopColor={colors.brand.secondary} stopOpacity="0.0" />
        </LinearGradient>
      </Defs>

      {/* Grid lines */}
      {[0, 0.5, 1].map((t, i) => {
        const y = paddingTop + chartH * t;
        const val = (maxH - t * range).toFixed(1);
        return (
          <React.Fragment key={i}>
            <Line
              x1={paddingLeft}
              y1={y}
              x2={width - paddingRight}
              y2={y}
              stroke={colors.border.subtle}
              strokeWidth={0.8}
              strokeDasharray="3,3"
            />
            <SvgText x={paddingLeft - 4} y={y + 3} fontSize={8} fill={colors.text.tertiary} textAnchor="end">
              {val}
            </SvgText>
          </React.Fragment>
        );
      })}

      <Path d={areaPath} fill="url(#hcapGrad)" />
      <Path
        d={linePath}
        stroke={colors.brand.secondary}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />

      {data.map((d, i) => {
        if (i % labelStep !== 0 && i !== data.length - 1) return null;
        return (
          <React.Fragment key={i}>
            <Circle cx={getX(i)} cy={getY(d.handicap)} r={3} fill={colors.brand.secondary} />
            <SvgText x={getX(i)} y={height - 4} fontSize={8} fill={colors.text.tertiary} textAnchor="middle">
              {d.date.split('-')[1]}
            </SvgText>
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
