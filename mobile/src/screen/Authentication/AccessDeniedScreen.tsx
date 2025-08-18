import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {useContext} from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';
import {colors, colorStyles, layoutStyles, textStyles} from '../../style';
import {AuthContext} from '../../service/AuthProvider';

const AccessDeniedScreen = () => {
  const {isLoggedIn} = useContext(AuthContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();
  return (
    <View
      style={[layoutStyles.container, layoutStyles.boxHCenter, layoutStyles.boxVLeft]}>
      <View style={styles.rowTopPadding}>
        <Text style={[textStyles.title, colorStyles.error, styles.titleMargin]}>
          Access Denied
        </Text>
      </View>

      <View style={[styles.rowTopPadding]}>
        <Text style={[textStyles.text1, colorStyles.alternate, textStyles.textCenter]}>
          You do not have access permission
        </Text>
      </View>

      {!isLoggedIn ? (
        <>
          <Text style={[textStyles.text1, colorStyles.alternate, textStyles.textCenter]}>
            Login required to have access
          </Text>

          <View style={styles.rowTopPadding}>
            <Button
              title="Login"
              color={colors.primary.main}
              onPress={() => navigation.navigate('Login')}
            />
          </View>
        </>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  rowTopPadding: {
    paddingTop: 15,
  },
  titleMargin: {
    marginTop: 50,
  },
});

export default AccessDeniedScreen;
