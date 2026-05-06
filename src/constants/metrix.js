import {Dimensions, PixelRatio, Platform} from 'react-native';
let {height, width} = Dimensions.get('window');

Dimensions.addEventListener('change', ({window, screen}) => {
  height = window.height;
  width = window.width;
});

const isIphoneX = () =>
  Platform.OS === 'ios' && !Platform.isPad && (height >= 812 || width >= 812);

height -= Platform.OS == 'ios' ? (isIphoneX() ? 70 : 20) : 24;

const scale = height / 812;

const normalize = size => {
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize + 0.5));
};

const VerticalSize = (size = 812) => (size / 812) * height;
const HorizontalSize = (size = 375) => {
  const scaled = (size / 375) * width;
  return Math.max(size * 0.8, Math.min(scaled, size * 1.2));
};

export default {
  Radius: VerticalSize(30),
  LightRadius: VerticalSize(13),
  ActiveOpacity: 0.7,
  customFontSize: normalize,
  FontRegular: normalize(16),
  FontExtraSmall: normalize(12),
  FontSmall: normalize(14),
  FontMedium: normalize(18),
  FontLarge: normalize(22),
  FontExtraLarge: normalize(30),
  FontTiny: normalize(10),
  FontExtraTiny:normalize(8),
  VerticalSize,
  HorizontalSize,
};
