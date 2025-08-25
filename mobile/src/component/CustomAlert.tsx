import React from 'react';
import {Modal, View, Text, StyleSheet, Pressable} from 'react-native';
import {colorStyles} from '../style';

export enum AlertMode {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export type CustomAlertProps = {
  isVisible: boolean;
  mode: AlertMode;
  title: string;
  message: string;
  closeAlert?: () => void;
};

const CustomAlert = ({isVisible, mode, title, message, closeAlert}: CustomAlertProps) => {
  const modeColor = () => {
    if (mode === 'info') {
      return colorStyles.info;
    }

    if (mode === 'success') {
      return colorStyles.success;
    }

    if (mode === 'warning') {
      return colorStyles.warning;
    }

    if (mode === 'error') {
      return colorStyles.error;
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      statusBarTranslucent={true}
      navigationBarTranslucent={true}
      visible={isVisible}
      onRequestClose={() => {
        console.log('alert closed');
      }}>
      <View style={styles.overlay}>
        <View style={styles.alertBox}>
          <View style={styles.header}>
            <Text style={[styles.title, modeColor()]}>{title}</Text>
          </View>
          <View style={styles.content}>
            <Text style={[styles.message, colorStyles.primary]}>{message}</Text>
          </View>
          <View style={styles.action}>
            <Pressable
              style={[styles.button, colorStyles.secondaryBg]}
              onPress={closeAlert}>
              <Text style={colorStyles.alternate}>Close</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBox: {
    width: 350,
    backgroundColor: 'rgb(50, 50, 50)',
    padding: 10,
    borderRadius: 10,
    borderColor: 'rgb(70, 70, 70)',
    borderWidth: 1,
  },
  header: {
    alignItems: 'flex-start',
  },
  content: {
    alignItems: 'flex-start',
  },
  action: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 15,
  },
  button: {
    justifyContent: 'flex-end',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
});

export default CustomAlert;
