import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../styles/color';
import { ScrollView, Text, View } from 'react-native';
import { scale } from '../../helpers/scaler';
import { texts } from '../../styles/texts';
import SummaryFields from '../../components/common/summaryFields';
import { useState } from 'react';

const SummaryScreen = () => {
  const [name, setName] = useState('John Doe');
  const [address, setAddress] = useState('123 Main St, Springfield');
  const [pinCode, setPinCode] = useState('110224');
  const [playingStatus, setPlayingStatus] = useState('Looking for Playground');
  const [sportYouLike, setSportYouLike] = useState('Badminton');
  const [feedback, setFeedback] = useState('Great app!');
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
            Your details
          </Text>
        </View>
        <ScrollView contentContainerStyle={{ paddingHorizontal: scale(16) }}>
          <SummaryFields label="Name" value={name} />
          <SummaryFields label="Address" value={address} />
          <SummaryFields label="Pin Code" value={pinCode} />
          <SummaryFields label="Playing Status" value={playingStatus} />
          <SummaryFields label="Sport you like" value={sportYouLike} />
          <SummaryFields label="Feedback" value={feedback} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default SummaryScreen;
