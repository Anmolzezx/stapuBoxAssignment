import React from 'react';
import { Path, Svg } from 'react-native-svg';

interface ChevronLeftIconProps {
  width?: string | number;
  height?: string | number;
  color?: string;
}

function ChevronLeftIcon({
  width = 16,
  height = 16,
  color = '#e3e3e3',
}: ChevronLeftIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 -960 960 960" fill="none">
      <Path
        fill={color}
        d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"
      />
    </Svg>
  );
}

export default ChevronLeftIcon;
