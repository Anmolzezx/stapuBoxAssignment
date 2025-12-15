import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../styles/color';
import { Text, View } from 'react-native';
import { texts } from '../../styles/texts';
import { scale } from '../../helpers/scaler';
import CustomTextInput from '../../components/common/customTextInput';
import { useState } from 'react';
import VSpacer from '../../components/base/spacer/VSpacer';

const BasicInfo = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [pinCode, setPinCode] = useState('');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.Others.black }}>
      <View style={{ flex: 1, backgroundColor: colors.Others.black }}>
        <View
          style={{
            paddingVertical: scale(8),
            paddingHorizontal: scale(16),
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={[texts.body.medium.semibold, { color: colors.Others.white }]}
          >
            Enter your details
          </Text>
        </View>
        <View
          style={{
            marginLeft: scale(16),
            marginRight: scale(14),
            marginTop: scale(40),
          }}
        >
          <CustomTextInput
            label="Name*"
            placeholder="antoine@soch.at"
            value={name}
            onChangeText={setName}
          />
          <VSpacer height={scale(24)} />
          <CustomTextInput
            label="Address*"
            placeholder="Address Line 1"
            value={address}
            onChangeText={setAddress}
          />
          <CustomTextInput
            placeholder="Address Line 2 (Optional)"
            value={addressLine2}
            onChangeText={setAddressLine2}
          />
          <VSpacer height={scale(24)} />
          <CustomTextInput
            label="Pin Code*"
            placeholder="110224"
            value={pinCode}
            onChangeText={setPinCode}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default BasicInfo;
