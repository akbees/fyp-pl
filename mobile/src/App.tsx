import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import RootStackNavigation from './navigation/RootStackNavigation';
import LoaderProvider from './service/LoaderProvider';
import AuthProvider from './service/AuthProvider';

function App() {
  return (
    <LoaderProvider>
      <NavigationContainer theme={DarkTheme}>
        <AuthProvider>
          <RootStackNavigation />
        </AuthProvider>
      </NavigationContainer>
    </LoaderProvider>
  );
}

export default App;
