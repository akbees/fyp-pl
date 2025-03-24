import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import RootStackNavigation from './navigation/RootStackNavigation';

function App() {
  return (
    <NavigationContainer>
      <RootStackNavigation />
    </NavigationContainer>
  );
}

export default App;
