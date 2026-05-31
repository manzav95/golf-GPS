import React, { useMemo } from 'react';
import { View, Dimensions, Text } from 'react-native';
import Svg, {
  Path, Circle, Ellipse, Polygon,
  Defs, RadialGradient, LinearGradient, Stop,
  G, Rect, Text as SvgText,
} from 'react-native-svg';
import { HoleLayout } from '../../types/course';
import { useTheme } from '../../hooks/useTheme';

interface HoleMapProps {
  hole: HoleLayout;
  selectedTee?: 'black' | 'blue' | 'white' | 'red';
  showYardages?: boolean;
  compact?: boolean;
}

const VIEW_W = 200;
const VIEW_H = 420;

export function HoleMap({ hole, selectedTee = 'white', showYardages = true, compact = false }: HoleMapProps) {
  const theme = useTheme();
  const { colors } = theme;
  const screenW = Dimensions.get('window').width;
  const mapWidth = compact ? 160 : screenW - 32;
  const mapHeight = compact ? 280 : Math.min(screenW * 2, 520);

  const teeColor = {
    black: '#1A1A1A',
    blue: '#1D4ED8',
    white: '#FFFFFF',
    red: '#DC2626',
  }[selectedTee];

  const yardage = {
    black: hole.yardageBlack,
    blue: hole.yardageBlue,
    white: hole.yardageWhite,
    red: hole.yardageRed,
  }[selectedTee];

  return (
    <View
      style={{
        width: mapWidth,
        height: mapHeight,
        borderRadius: compact ? 12 : 20,
        overflow: 'hidden',
        alignSelf: 'center',
      }}
    >
      <Svg
        width={mapWidth}
        height={mapHeight}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <Defs>
          {/* Sky gradient for background */}
          <LinearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={theme.isDark ? '#0F2037' : '#BAE6FD'} stopOpacity="1" />
            <Stop offset="0.4" stopColor={theme.isDark ? '#0B2D1A' : '#D1FAE5'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#0A1F0F' : '#DCFCE7'} stopOpacity="1" />
          </LinearGradient>
          {/* Rough gradient */}
          <LinearGradient id="roughGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={theme.isDark ? '#1A3D22' : '#4A8C5C'} stopOpacity="1" />
            <Stop offset="0.5" stopColor={theme.isDark ? '#1F4A29' : '#4E9660'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#1A3D22' : '#4A8C5C'} stopOpacity="1" />
          </LinearGradient>
          {/* Fairway gradient */}
          <LinearGradient id="fairwayGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={theme.isDark ? '#2E6644' : '#5CB87A'} stopOpacity="1" />
            <Stop offset="0.5" stopColor={theme.isDark ? '#3A7D52' : '#68C488'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#2E6644' : '#5CB87A'} stopOpacity="1" />
          </LinearGradient>
          {/* Green gradient */}
          <RadialGradient id="greenGrad" cx="50%" cy="50%" r="60%" fx="50%" fy="40%">
            <Stop offset="0" stopColor={theme.isDark ? '#3A8C58' : '#40A86A'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#1F5236' : '#2E7D52'} stopOpacity="1" />
          </RadialGradient>
          {/* Bunker gradient */}
          <RadialGradient id="bunkerGrad" cx="40%" cy="35%" r="70%">
            <Stop offset="0" stopColor={theme.isDark ? '#C8A870' : '#F0DBA0'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#A08050' : '#D4B878'} stopOpacity="1" />
          </RadialGradient>
          {/* Water gradient */}
          <LinearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={theme.isDark ? '#1E3A8A' : '#38BDF8'} stopOpacity="0.9" />
            <Stop offset="1" stopColor={theme.isDark ? '#1E3A5A' : '#0369A1'} stopOpacity="1" />
          </LinearGradient>
          {/* Tree gradient */}
          <RadialGradient id="treeGrad" cx="45%" cy="35%" r="65%">
            <Stop offset="0" stopColor={theme.isDark ? '#2D5C38' : '#3A7A48'} stopOpacity="1" />
            <Stop offset="1" stopColor={theme.isDark ? '#1A3822' : '#1E4D2A'} stopOpacity="1" />
          </RadialGradient>
        </Defs>

        {/* Background / sky */}
        <Rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="url(#skyGrad)" />

        {/* Rough layer covering full width */}
        <Rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="url(#roughGrad)" />

        {/* Fairway */}
        <Path
          d={hole.fairwayPath}
          fill="url(#fairwayGrad)"
          stroke={theme.isDark ? '#1E4D2A' : '#4DAF6A'}
          strokeWidth={0.5}
        />

        {/* Water hazards */}
        {hole.waterHazards.map((water, i) => {
          if (water.isEllipse && water.cx !== undefined) {
            return (
              <G key={`water-${i}`}>
                <Ellipse
                  cx={water.cx}
                  cy={water.cy}
                  rx={water.rx}
                  ry={water.ry}
                  fill="url(#waterGrad)"
                  stroke={theme.isDark ? '#1E3A8A' : '#0EA5E9'}
                  strokeWidth={1}
                />
                {/* Water ripple lines */}
                <Ellipse
                  cx={water.cx}
                  cy={(water.cy ?? 0) - 3}
                  rx={(water.rx ?? 0) * 0.6}
                  ry={(water.ry ?? 0) * 0.4}
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth={0.8}
                />
              </G>
            );
          }
          if (water.points && water.points.length > 0) {
            const pts = water.points.map(p => `${p.x},${p.y}`).join(' ');
            return (
              <Polygon
                key={`water-${i}`}
                points={pts}
                fill="url(#waterGrad)"
                stroke={theme.isDark ? '#1E3A8A' : '#0EA5E9'}
                strokeWidth={1}
              />
            );
          }
          return null;
        })}

        {/* Trees */}
        {hole.trees.map((tree, i) => (
          <G key={`tree-${i}`}>
            {/* Shadow */}
            <Ellipse
              cx={tree.cx + 2}
              cy={tree.cy + 2}
              rx={tree.r * 0.9}
              ry={tree.r * 0.6}
              fill="rgba(0,0,0,0.2)"
            />
            {/* Tree canopy */}
            <Circle
              cx={tree.cx}
              cy={tree.cy}
              r={tree.r}
              fill="url(#treeGrad)"
            />
            {/* Highlight */}
            <Circle
              cx={tree.cx - tree.r * 0.25}
              cy={tree.cy - tree.r * 0.25}
              r={tree.r * 0.35}
              fill="rgba(255,255,255,0.08)"
            />
          </G>
        ))}

        {/* Bunkers */}
        {hole.bunkers.map((bunker, i) => (
          <G key={`bunker-${i}`} rotation={bunker.rotate ?? 0} origin={`${bunker.cx}, ${bunker.cy}`}>
            <Ellipse
              cx={bunker.cx}
              cy={bunker.cy}
              rx={bunker.rx}
              ry={bunker.ry}
              fill="url(#bunkerGrad)"
              stroke={theme.isDark ? '#8A6030' : '#C8A050'}
              strokeWidth={0.8}
            />
            {/* Sand texture highlight */}
            <Ellipse
              cx={bunker.cx - bunker.rx * 0.2}
              cy={bunker.cy - bunker.ry * 0.2}
              rx={bunker.rx * 0.5}
              ry={bunker.ry * 0.4}
              fill="rgba(255,255,255,0.12)"
            />
          </G>
        ))}

        {/* Green */}
        <Path
          d={hole.greenPath}
          fill="url(#greenGrad)"
          stroke={theme.isDark ? '#1A5236' : '#1F6B3A'}
          strokeWidth={1.2}
        />

        {/* Pin */}
        <G>
          {/* Flag pole */}
          <Rect
            x={hole.pinPosition.x - 0.5}
            y={hole.pinPosition.y - 14}
            width={1}
            height={14}
            fill={theme.isDark ? '#E5E7EB' : '#374151'}
          />
          {/* Flag */}
          <Path
            d={`M ${hole.pinPosition.x} ${hole.pinPosition.y - 14} L ${hole.pinPosition.x + 6} ${hole.pinPosition.y - 11} L ${hole.pinPosition.x} ${hole.pinPosition.y - 8}`}
            fill="#EF4444"
          />
          {/* Hole circle */}
          <Circle
            cx={hole.pinPosition.x}
            cy={hole.pinPosition.y}
            r={2}
            fill={theme.isDark ? '#E5E7EB' : '#374151'}
          />
        </G>

        {/* Tee box */}
        <G>
          <Rect
            x={hole.teeBox.x}
            y={hole.teeBox.y}
            width={hole.teeBox.width}
            height={hole.teeBox.height}
            rx={3}
            fill={theme.isDark ? '#2E7D32' : '#4CAF50'}
            stroke={theme.isDark ? '#1A5236' : '#2E7D32'}
            strokeWidth={1}
          />
          {/* Tee marker */}
          <Circle
            cx={hole.teeBox.x + hole.teeBox.width / 2}
            cy={hole.teeBox.y + hole.teeBox.height / 2}
            r={4}
            fill={teeColor}
            stroke="rgba(0,0,0,0.2)"
            strokeWidth={0.8}
          />
        </G>

        {/* Yardage markers */}
        {showYardages && hole.yardageMarkers.map((marker, i) => (
          <G key={`yd-${i}`}>
            {/* Marker line */}
            <Rect
              x={marker.x - 18}
              y={marker.y - 0.5}
              width={36}
              height={1}
              fill={
                marker.yardage === 150
                  ? '#FFFFFF'
                  : marker.yardage === 200
                  ? '#3B82F6'
                  : 'rgba(255,255,255,0.5)'
              }
              opacity={0.6}
            />
            {/* Yardage badge */}
            <Rect
              x={marker.x + 22}
              y={marker.y - 7}
              width={24}
              height={14}
              rx={3}
              fill={
                marker.yardage === 150
                  ? 'rgba(255,255,255,0.9)'
                  : 'rgba(0,0,0,0.55)'
              }
            />
            <SvgText
              x={marker.x + 34}
              y={marker.y + 4}
              fontSize={8}
              fontWeight="700"
              fill={marker.yardage === 150 ? '#0F172A' : '#FFFFFF'}
              textAnchor="middle"
            >
              {marker.yardage}
            </SvgText>
          </G>
        ))}

        {/* Hole number badge - top left */}
        <G>
          <Rect x={8} y={10} width={32} height={20} rx={5} fill="rgba(0,0,0,0.55)" />
          <SvgText x={24} y={23} fontSize={11} fontWeight="700" fill="white" textAnchor="middle">
            {hole.holeNumber}
          </SvgText>
        </G>

        {/* Par badge - top right */}
        <G>
          <Rect x={VIEW_W - 42} y={10} width={34} height={20} rx={5} fill="rgba(0,0,0,0.55)" />
          <SvgText x={VIEW_W - 25} y={23} fontSize={11} fontWeight="700" fill="white" textAnchor="middle">
            Par {hole.par}
          </SvgText>
        </G>
      </Svg>
    </View>
  );
}
