import React from 'react';
import {
  TextInput,
  View,
  Text,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import colors from '../../styles/color';
import { fonts } from '../../styles/fonts';
import { texts } from '../../styles/texts';
import { scale } from '../../helpers/scaler';

interface CustomTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  errorStyle?: TextStyle;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  error,
  errorStyle,
  placeholder,
  value,
  onChangeText,
 
}) => (
  <View style={{ marginBottom: 16 }}>
    {label && (
      <Text style={[texts.body.small.semibold, { color: colors.Others.white, marginBottom: scale(8) }]}>
        {label}
      </Text>
    )}
    <TextInput
      style={[
        texts.body.medium.regular,
        {
          borderWidth: scale(1),
          borderColor: error ? 'red' : 'rgba(160, 160, 160, 0.7)',
          borderRadius: scale(8),
          padding: scale(12),
          color: colors.Others.white,
        },
      ]}
      placeholder={placeholder}
      placeholderTextColor="rgba(128, 128, 128, 0.55)"
      value={value}
      onChangeText={onChangeText}
      
    />
    {error && (
      <Text
        style={{
          color: 'red',
          marginTop: 4,
          fontSize: 13,
          fontFamily: fonts.regular,
          ...(errorStyle || {}),
        }}
      >
        {error}
      </Text>
    )}
  </View>
);

export default CustomTextInput;
