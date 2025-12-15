import {
  NativeSyntheticEvent,
  Pressable,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../styles/color';
import ChevronLeftIcon from '../../../assets/icons/ChevronLeftIcon';
import { scale } from '../../helpers/scaler';
import { texts } from '../../styles/texts';
import { useRef, useState } from 'react';

const OtpScreen = ({
  route,
  navigation,
}: {
  route: { params: { phoneNumber: string } };
  navigation: any;
}) => {
  const phoneNumber = route.params.phoneNumber;
  const inputs = useRef<(TextInput | null)[]>([]);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (text: string, index: number) => {
    if (text.length === 1 && !isNaN(Number(text))) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (index < otp.length - 1) {
        inputs.current[index + 1]?.focus();
      }
    }
  };
  const handleKeyPress = (
    { nativeEvent }: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (nativeEvent.key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        inputs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
      } else {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.Others.black }}>
      <View style={{ flex: 1, backgroundColor: colors.Others.black }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: scale(8),
            paddingHorizontal: scale(16),
            justifyContent: 'space-between',
          }}
        >
          <Pressable
            style={{
              backgroundColor: colors.greyScale[50],
              borderRadius: scale(100),
              padding: scale(8),
            }}
            onPress={() => navigation.goBack()}
          >
            <ChevronLeftIcon color={colors.Others.white} />
          </Pressable>

          <Text
            style={[texts.body.medium.semibold, { color: colors.Others.white }]}
          >
            Phone Verification
          </Text>
          <View
            style={{
              borderRadius: scale(100),
              padding: scale(8),
              gap: scale(8),
            }}
          />
        </View>
        <Text
          style={[
            texts.body.large.semibold,
            {
              color: colors.Others.white,
              marginLeft: scale(18),
              marginRight: scale(14),
              marginTop: scale(32),
            },
          ]}
        >
          Enter 4 digit OTP sent to +91 {phoneNumber}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            gap: scale(8),
            marginTop: scale(32),
            marginBottom: scale(16),
            marginLeft: scale(18),
            marginRight: scale(17),
          }}
        >
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputs.current[index] = ref;
              }}
              style={[
                {
                  ...texts.body.medium.medium,
                  width: scale(50),
                  height: scale(50),
                  borderRadius: scale(8),
                  borderWidth: scale(1.2),
                  borderColor: isFocused
                    ? colors.Others.white
                    : 'rgba(255, 255, 255, 0.2)',
                  backgroundColor: colors.Others.black,
                  color: colors.Others.white,
                  textAlign: 'center',
                  
                },
                digit !== '' && { borderColor: colors.greyScale[50] },
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
            />
          ))}
        </View>
        <Pressable onPress={() => navigation.navigate('BasicInfo')}>
          <Text
            style={[
              texts.body.small.semibold,
              {
                color: colors.primary[500],
                marginLeft: scale(16),
                marginTop: scale(24),
              },
            ]}
          >
            Resend OTP
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default OtpScreen;
