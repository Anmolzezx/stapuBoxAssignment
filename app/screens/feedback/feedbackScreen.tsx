import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../styles/color';
import { Pressable, Text, View } from 'react-native';
import { scale } from '../../helpers/scaler';
import { NavigationProp } from '@react-navigation/native';
import ChevronLeftIcon from '../../../assets/icons/ChevronLeftIcon';
import { texts } from '../../styles/texts';
import CustomTextArea from '../../components/common/customTextArea';
import CustomButton from '../../components/base/button/customButton';

const FeedbackScreen = ({
  navigation,
}: {
  navigation: NavigationProp<any>;
}) => {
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
            Enter your details
          </Text>
          <View
            style={{
              borderRadius: scale(100),
              padding: scale(8),
              gap: scale(8),
            }}
          />
        </View>
        <View style={{ marginHorizontal: scale(15), marginTop: scale(32) }}>
          <CustomTextArea
            label="Feedback"
            placeholder="Write your suggestion"
          />
        </View>
        <View>
          <CustomButton title="Submit" onPress={() => {}} />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default FeedbackScreen;
