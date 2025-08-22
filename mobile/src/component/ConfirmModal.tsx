import React from 'react';
import {Modal, View, Text, Pressable, StyleSheet} from 'react-native';
import {colors, colorStyles, textStyles} from '../style';

export type ConfirmModalPropType = {
  isVisible: boolean;
  message: string;
  confirmHandler: () => void;
  cancelHandler: () => void;
};

const ConfirmModal = ({
  isVisible,
  message,
  confirmHandler,
  cancelHandler,
}: ConfirmModalPropType) => {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={cancelHandler}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={[textStyles.title, colorStyles.warning]}>Confirmation</Text>
          <Text style={[textStyles.text1, colorStyles.primary]}>{message}</Text>

          <View style={styles.actions}>
            <Pressable
              style={[styles.button, colorStyles.successBg]}
              onPress={confirmHandler}>
              <Text style={styles.buttonText}>Confirm</Text>
            </Pressable>
            <Pressable
              style={[styles.button, colorStyles.warningBg]}
              onPress={cancelHandler}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: colors.alternateBg,
    borderColor: 'rgb(70, 70, 70)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    width: '80%',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 15,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {fontWeight: 'bold'},
});
