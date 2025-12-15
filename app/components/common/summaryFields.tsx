import { Text, View } from 'react-native';
import { scale } from '../../helpers/scaler';
import colors from '../../styles/color';
import { texts } from '../../styles/texts';

interface SummaryFieldsProps {
  label: string;
  value: string;
}

const SummaryFields = ({ label, value }: SummaryFieldsProps) => {
  return (
    <View
      style={{
        gap: scale(2),
        flexDirection: 'column',
        marginBottom: scale(24),
      }}
    >
      <Text style={[texts.body.small.semibold, { color: colors.Others.white }]}>
        {label}
      </Text>
      <Text style={[texts.body.medium.regular, { color: colors.Others.white }]}>
        {value}
      </Text>
    </View>
  );
};
export default SummaryFields;
