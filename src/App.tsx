import '../global.css';
import { StatusBar, useColorScheme } from 'react-native';
import { ApplicationContainer } from '@/app/container.tsx';
import { APP_COLOR } from '@/shared/utils/colors.ts';
import { AppNavigator } from '@/app/navigator.tsx';

function App() {
  const theme = useColorScheme();

  return (
    <>
      <StatusBar
        backgroundColor={theme === 'dark' ? APP_COLOR.COLOR_INK_DARKEST : '#fff'}
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
      />
      <ApplicationContainer>
        <AppNavigator />
      </ApplicationContainer>
    </>
  );
}

export default App;
