import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import RootStackNavigation from './navigation/RootStackNavigation';

function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <RootStackNavigation />
    </NavigationContainer>
  );
}

export default App;
