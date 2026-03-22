import Svg, { Path } from 'react-native-svg';
import { IconProps } from '../../types';
import { COLORS } from '../../utils/constants.ts';

export const ChevronIcon = ({ size = 16, color = COLORS.white }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.00428 1.86608C5.29915 1.53704 5.80492 1.50934 6.13396 1.80421L11.2783 6.41431C12.2406 7.2767 12.2406 8.72326 11.2783 9.58566L6.13396 14.1958C5.80492 14.4906 5.29915 14.4629 5.00428 14.1339C4.70941 13.8048 4.73712 13.2991 5.06615 13.0042L10.2105 8.39411C10.4632 8.16761 10.4632 7.83235 10.2105 7.60586L5.06615 2.99576C4.73712 2.70089 4.70941 2.19512 5.00428 1.86608Z"
      fill={color}
    />
  </Svg>
);
