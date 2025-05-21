import React, {useContext, useEffect, useState} from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet, Pressable} from 'react-native';

type CustomAlertProps = {
  isVisible: boolean;
  title: string;
  message: string;
  closeAlert: () => void;
};

const CustomAlert = ({isVisible, title, message, closeAlert}: CustomAlertProps) => {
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
            <Text style={styles.title}>{title}</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.message}>{message}</Text>
          </View>
          <View style={styles.action}>
            <Pressable style={styles.button} onPress={closeAlert}>
              <Text style={styles.buttonText}>Close</Text>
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
    width: 300,
    backgroundColor: 'rgb(70, 70, 70)',
    padding: 10,
    borderRadius: 10,
    borderColor: 'rgb(255, 0, 0)',
    borderWidth: 2,
    // alignItems: 'center',
  },
  header: {
    alignItems: 'flex-start',
  },
  content: {
    alignItems: 'flex-start',
  },
  action: {
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#ffd900',
  },
  message: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 15,
    color: 'rgb(220, 156, 254)',
  },
  button: {
    justifyContent: 'flex-end',
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default CustomAlert;
