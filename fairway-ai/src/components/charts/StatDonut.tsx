import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

interface DonutSegment {
  value: number;
  color: string;
  label: string;
}

interface StatDonutProps {
  segments: DonutSegment[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSublabel?: string;
}

export function StatDonut({ segments, size = 100, strokeWidth = 10, centerLabel, centerSublabel }: StatDonutProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  let cumulativePercent = 0;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          {segments.map((seg, i) => {
            const dashArray = circumference;
            const dashOffset = circumference - (seg.value / total) * circumference;
            const rotation = cumulativePercent * 360;
            cumulativePercent += seg.value / total;
            return (
              <Circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                rotation={rotation}
                origin={`${size / 2}, ${size / 2}`}
                strokeLinecap="butt"
              />
            );
          })}
        </G>
      </Svg>
      {centerLabel && (
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#0F172A' }}>{centerLabel}</Text>
          {centerSublabel && (
            <Text style={{ fontSize: 9, color: '#64748B', fontWeight: '500' }}>{centerSublabel}</Text>
          )}
        </View>
      )}
    </View>
  );
}
