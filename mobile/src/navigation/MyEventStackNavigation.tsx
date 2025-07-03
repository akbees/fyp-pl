import React, {useContext} from 'react';
import ListMyEventScreen from '../screen/MyEvent/ListMyEventScreen';
import ViewMyEventScreen from '../screen/MyEvent/ViewMyEventScreen';
import UpdateMyEventScreen from '../screen/MyEvent/UpdateMyEventScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {colors, textStyles} from '../style';

export type MyEventStackNavParamList = {
  ListMyEvent: undefined;
  ViewMyEvent: undefined;
  UpdateMyEvent: undefined;
};

function MyEventStackNavigation() {
  const {hasAccess} = useContext(AuthContext);
  const Stack = createNativeStackNavigator<MyEventStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="ListMyEvent"
      screenOptions={{
        title: 'My Event',
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.headerTintColor,
        headerBackVisible: true,
      }}>
      {hasAccess(['ROLE_ORGANIZER']) ? (
        <>
          <Stack.Screen name="ListMyEvent" component={ListMyEventScreen} />
          <Stack.Screen name="ViewMyEvent" component={ViewMyEventScreen} />
          <Stack.Screen name="UpdateMyEvent" component={UpdateMyEventScreen} />
        </>
      ) : (
        <Stack.Screen name="ListMyEvent" component={AccessDeniedScreen} />
      )}
    </Stack.Navigator>
  );
}

export default MyEventStackNavigation;
