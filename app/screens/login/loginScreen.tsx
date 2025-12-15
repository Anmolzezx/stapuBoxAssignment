import { Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../styles/color';
import { scale } from '../../helpers/scaler';
import { texts } from '../../styles/texts';
import VSpacer from '../../components/base/spacer/VSpacer';
import CustomButton from '../../components/base/button/customButton';
import { NavigationProp } from '@react-navigation/native';
import CustomTextInput from '../../components/common/customTextInput';
import { useState } from 'react';
import DropDownIcon from '../../../assets/icons/dropDownIcon';
import { sendOtp } from '../../api/authApi';

const LoginScreen = ({ navigation }: { navigation: NavigationProp<any> }) => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isFocused, setIsFocused] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.Others.black }}>
      <View style={{ flex: 1, backgroundColor: colors.Others.black }}>
        <View style={{ padding: scale(16), flex: 1, justifyContent: 'center' }}>
          <Text
            style={[
              texts.body.large.semibold,
              {
                color: colors.Others.white,
                textAlign: 'center',
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            Login to Your Account
          </Text>
          <VSpacer height={scale(24)} />
          <View style={{ gap: scale(16), flexDirection: 'row' }}>
            <View
              style={{
                flexDirection: 'row',
                borderWidth: 1.2,
                borderColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: scale(8),
                width: scale(64),
                height: scale(48),
                paddingHorizontal: scale(8),
                gap: scale(7),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  texts.body.medium.medium,
                  { color: colors.Others.white },
                ]}
              >
                +91
              </Text>
              <DropDownIcon />
            </View>
            <TextInput
              style={[
                texts.body.medium.medium,
                {
                  borderRadius: scale(8),
                  flex: 1,
                  borderWidth: 1.2,
                  height: scale(48),
                  paddingHorizontal: scale(16),
                  paddingVertical: scale(8),
                  gap: scale(8),
                  color: colors.Others.white,
                  borderColor: isFocused
                    ? colors.Others.white
                    : 'rgba(255, 255, 255, 0.2)',
                },
              ]}
              placeholder="9999999999"
              placeholderTextColor={colors.greyScale.placeHolder}
              keyboardType="phone-pad"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              value={phoneNumber}
              onChangeText={v => setPhoneNumber(String(v))}
            />
          </View>
          <VSpacer height={scale(24)} />
          <CustomButton title="Send OTP" onPress={() => {}} disabled={false} />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: scale(24),
            }}
          >
            <Text
              style={[
                texts.body.small.semibold,
                { color: colors.Others.white },
              ]}
            >
              Don't have account?
            </Text>
            <Pressable onPress={() => {}}>
              <Text
                style={[
                  texts.body.small.semibold,
                  { color: colors.primary[500], marginLeft: scale(4) },
                ]}
              >
                Create Account
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
