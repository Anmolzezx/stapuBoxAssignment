import React, { useState } from 'react';
import { TextInput, View, Text, TextInputProps, TextStyle } from 'react-native';
import colors from '../../styles/color';
import { fonts } from '../../styles/fonts';
import { texts } from '../../styles/texts';
import { scale } from '../../helpers/scaler';

type TextAreaState = 'default' | 'error' | 'disabled' | 'focused';

interface CustomTextAreaProps extends TextInputProps {
  label?: string;
  error?: string;
  placeholder?: string;
  numberOfLines?: number;
  state?: TextAreaState;
  errorStyle?: TextStyle;
  maxLength?: number;
  value?: string;
  onChangeText?: (text: string) => void;
}

const CustomTextArea: React.FC<CustomTextAreaProps> = ({
  label,
  error,
  placeholder,
  numberOfLines,
  state = 'default',
  errorStyle,
  maxLength = 1000,
  value = '',
  onChangeText,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState<string>(value);

  const handleChangeText = (text: string) => {
    setInternalValue(text);
    if (onChangeText) onChangeText(text);
  };

  const displayValue = typeof value === 'string' ? value : internalValue;

  return (
    <View style={{}}>
      {label && (
        <Text
          style={[
            texts.body.small.semibold,
            { color: colors.Others.black, marginBottom: scale(2) },
          ]}
        >
          {label}
        </Text>
      )}
      <View>
        <TextInput
          style={[
            texts.body.medium.regular,
            {
              borderWidth: scale(1),
              borderColor: error ? 'red' : 'rgba(160, 160, 160, 0.7)',
              borderRadius: scale(8),
              padding: scale(12),
              color: colors.Others.black,
              backgroundColor: colors.Others.white,
              minHeight: scale(214),
              textAlignVertical: 'top',
            },
          ]}
          multiline
          numberOfLines={numberOfLines || 9}
          placeholderTextColor="rgba(128, 128, 128, 0.55)"
          placeholder={placeholder}
          maxLength={maxLength}
          value={displayValue}
          onChangeText={handleChangeText}
          {...props}
        />
        <Text
          style={{
            position: 'absolute',
            right: scale(12),
            bottom: scale(8),
            color: colors.greyScale.placeHolder,
            fontSize: scale(13),
            fontFamily: fonts.regular,
          }}
        >
          {`${displayValue.length}/${maxLength}`}
        </Text>
      </View>
      {error && (
        <Text
          style={{
            color: 'red',
            marginTop: scale(4),
            fontSize: scale(13),
            fontFamily: fonts.regular,
            ...(errorStyle || {}),
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

export default CustomTextArea;
