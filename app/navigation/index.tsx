import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/login/loginScreen';
import OtpScreen from '../screens/login/otpScreen';
import BasicInfo from '../screens/profile/basicInfo';
import SportsInfo from '../screens/profile/sportsInfo';
import FeedbackScreen from '../screens/feedback/feedbackScreen';
import SummaryScreen from '../screens/profile/summaryScreen';

const Stack = createStackNavigator();

const Navigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OtpScreen"
        component={OtpScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BasicInfo"
        component={BasicInfo}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SportsInfo"
        component={SportsInfo}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="FeedbackScreen"
        component={FeedbackScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SummaryScreen"
        component={SummaryScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default Navigation;
