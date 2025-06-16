import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import RootStackNavigation from './navigation/RootStackNavigation';
import LoaderProvider from './service/LoaderProvider';
import AuthProvider from './service/AuthProvider';

function App() {
  return (
    <LoaderProvider>
      <AuthProvider>
        <NavigationContainer theme={DarkTheme}>
          <RootStackNavigation />
        </NavigationContainer>
      </AuthProvider>
    </LoaderProvider>
  );
}

export default App;
