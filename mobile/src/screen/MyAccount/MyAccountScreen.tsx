import React, {useContext, useEffect, useState} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import ConfirmModal, {ConfirmModalPropType} from '../../component/ConfirmModal';
import {LoaderContext} from '../../service/LoaderProvider';
import UserService, {User} from '../../service/UserService';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import {AuthContext} from '../../service/AuthProvider';

const ConfirmModalDefaultProps = {
  isVisible: false,
  message: '',
  confirmHandler: () => {},
  cancelHandler: () => {},
};

const MyAccountScreen = ({navigation}: any) => {
  const {switchLoader} = useContext(LoaderContext);
  const {logout} = useContext(AuthContext);
  const [userDetail, setUserDetail] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<ConfirmModalPropType>(
    ConfirmModalDefaultProps,
  );

  useEffect(() => {
    if (userDetail === null) {
      getUserData();
    }
  }, []);

  const getUserData = async () => {
    try {
      switchLoader(true);
      const response = await UserService.getUserData();

      if (response.status === 200) {
        switchLoader(false);
        setUserDetail(response.data);
      }
    } catch (error: any) {
      switchLoader(false);

      if (error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('Internal error occurred');
    }
  };

  const openConfirmModal = () => {
    setConfirmModal(prev => ({
      ...prev,
      isVisible: true,
      message: 'Are you sure you want to delete your account?',
    }));
  };

  const closeConfirmModal = () => {
    setConfirmModal(prev => ({...prev, isVisible: false, message: ''}));
  };

  const deleteUser = async () => {
    try {
      switchLoader(true);

      if (userDetail && userDetail.id) {
        const response = await UserService.deleteUserReq(userDetail.id);

        if (response.status === 200) {
          switchLoader(false);
        }

        if (response.status === 200 && response.data.isInActive) {
          logout();
        }
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }
      setError('Internal error occurred');
    }
  };

  const onConfirmDelete = () => {
    closeConfirmModal();
    deleteUser();
  };

  const onCancelDelete = () => {
    closeConfirmModal();
  };

  return (
    <>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            MyAccountScreen
          </Text>
        </View>

        {error !== null ? (
          <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
            <Text style={textStyles.errorMessage}>{error}</Text>
          </View>
        ) : null}

        {userDetail !== null ? (
          <View style={[styles.content, layoutStyles.column]}>
            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Firstname: '}</Text>
              <Text
                style={[
                  styles.contentTextValue,
                  {
                    textTransform: 'capitalize',
                  },
                ]}>
                {userDetail?.firstname}
              </Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Lastname: '}</Text>
              <Text
                style={[
                  styles.contentTextValue,
                  {
                    textTransform: 'capitalize',
                  },
                ]}>
                {userDetail?.lastname}
              </Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Email: '}</Text>
              <Text style={styles.contentTextValue}>{userDetail?.email}</Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Mobile No: '}</Text>
              <Text style={styles.contentTextValue}>{userDetail?.mobileNo}</Text>
            </View>

            <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
              <Pressable
                style={[styles.button, colorStyles.errorBg]}
                onPress={() => openConfirmModal()}>
                <Text style={[styles.buttonText]}>Delete</Text>
              </Pressable>

              <Pressable
                style={[styles.button, colorStyles.primaryBg]}
                onPress={() => {
                  navigation.navigate('UpdateAccount', {userDetail: userDetail});
                }}>
                <Text style={[styles.buttonText]}>Update</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        <ConfirmModal
          isVisible={confirmModal.isVisible}
          message={confirmModal.message}
          confirmHandler={onConfirmDelete}
          cancelHandler={onCancelDelete}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  content: {
    margin: 20,
  },
  contentDataLabel: {
    width: 100,
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.secondary.main,
  },
  contentTextValue: {
    width: '100%',
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.primary.light,
  },
  button: {
    display: 'flex',
    marginTop: 15,
    marginHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    padding: 8,
    elevation: 2,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
});

export default MyAccountScreen;
