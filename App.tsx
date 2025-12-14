import { useRef } from 'react';
import {
  SafeAreaProvider,

} from 'react-native-safe-area-context';
import Navigation from './app/navigation';
import { NavigationContainer } from '@react-navigation/native';

function App() {
  
 const navigationRef = useRef<any>(null);
  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef} >
        <Navigation />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}


export default App;
