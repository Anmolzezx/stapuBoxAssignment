import React from 'react';
import {
  TouchableOpacity,
  Text,
  GestureResponderEvent,
  ViewStyle,
  TextStyle,
  Pressable,
} from 'react-native';
import colors from '../../../styles/color';
import { texts } from '../../../styles/texts';
import { scale } from '../../../helpers/scaler';

interface CustomButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return (
    <Pressable
      style={{
        backgroundColor: colors.primary[500],
        paddingVertical: scale(12),
        paddingHorizontal: scale(24),
        borderRadius: scale(12),
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[texts.body.medium.bold, { color: colors.Others.white }]}>
        {title}
      </Text>
    </Pressable>
  );
};

export default CustomButton;
