import { TextStyle } from 'react-native';
import { scale } from '../helpers/scaler';
import { fonts } from './fonts';

interface TextStyleVariant extends TextStyle {}

interface TextVariants {
  bold: TextStyleVariant;
  semibold: TextStyleVariant;
  medium: TextStyleVariant;
  regular: TextStyleVariant;
}

interface BodyType {
  large: TextVariants;
  medium: TextVariants;
  small: TextVariants;
}
interface HeadingType {}

interface textStyles {
  heading: HeadingType;
  body: BodyType;
}
const texts: textStyles = {
  body: {
    large: {
      bold: {},
      semibold: {
        fontSize: scale(20),
        fontWeight: '600',
        lineHeight: scale(32),
        fontFamily: fonts.semiBold,
      },
      medium: {
        fontSize: scale(18),
        fontWeight: '500',
        lineHeight: scale(28),
        fontFamily: fonts.medium,
      },
      regular: {
        fontSize: scale(18),
        fontWeight: '400',
        lineHeight: scale(28),
        fontFamily: fonts.regular,
      },
    },
    medium: {
      bold: {},
      semibold: {
        fontSize: scale(16),
        fontWeight: '600',
        lineHeight: scale(24),
        fontFamily: fonts.semiBold,
      },
      medium: {
        fontSize:scale(18),
        fontWeight: '500',
        lineHeight: scale(24),
        fontFamily: fonts.medium,
      },
      regular: {
        fontSize: scale(16),
        fontWeight: '400',
        lineHeight: scale(20),
        fontFamily: fonts.regular,
      },
    },
    small: {
      bold: {},
      semibold: {
        fontFamily: fonts.semiBold,
        fontSize: scale(14),
        fontWeight: '600',
        lineHeight: scale(16),
      },
      medium: {},
      regular: {},
    },
  },
  heading: {},
};

export { texts };
