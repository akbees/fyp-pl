import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import RootStackNavigation from './navigation/RootStackNavigation';
import LoaderProvider from './service/LoaderProvider';

function App() {
  return (
    <LoaderProvider>
      <NavigationContainer theme={DarkTheme}>
        <RootStackNavigation />
      </NavigationContainer>
    </LoaderProvider>
  );
}

export default App;
