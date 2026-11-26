import {StyleSheet} from 'react-native';

// color options
export const colors = {
  headerTintColor: '#c2afe9',
  headerBg: '#0d0d0d',
  bg: 'rgb(20,20,20)',
  alternateBg: 'rgba(50, 50, 50, 1)',
  primary: {
    main: '#754ccd',
    light: '#c2afe9',
    dark: '#47288c',
  },
  secondary: {
    main: '#bb449d',
    light: '#e4b4d8',
    dark: '#853070',
  },
  info: {
    main: '#00bfff',
    light: '#33ccff',
    dark: '#0099cc',
  },
  success: {
    main: '#00ff5e',
    light: '#4dff8e',
    dark: '#00cc4b',
  },
  warning: {
    main: '#ffd900',
    light: '#ffe866',
    dark: '#ccad00',
    contrastText: '#141414',
  },
  error: {
    main: '#ff0000',
    light: '#ff4d4d',
    dark: '#800000',
  },
};

// text and background colors
export const colorStyles = StyleSheet.create({
  primary: {
    color: colors.primary.light,
  },
  secondary: {
    color: colors.secondary.main,
  },
  alternate: {
    color: '#ffffff',
  },
  info: {
    color: colors.info.main,
  },
  success: {
    color: colors.success.main,
  },
  warning: {
    color: colors.warning.main,
  },
  error: {
    color: colors.error.main,
  },
  primaryBg: {
    backgroundColor: colors.primary.main,
  },
  secondaryBg: {
    backgroundColor: colors.secondary.main,
  },
  alternateBg: {
    backgroundColor: colors.alternateBg,
  },
  infoBg: {
    backgroundColor: colors.info.main,
  },
  successBg: {
    backgroundColor: colors.success.main,
  },
  warningBg: {
    backgroundColor: colors.warning.main,
  },
  errorBg: {
    backgroundColor: colors.error.main,
  },
});

// layout styles
export const layoutStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  boxHCenter: {
    alignItems: 'center',
  },
  boxHLeft: {
    alignItems: 'flex-start',
  },
  boxHRight: {
    alignItems: 'flex-start',
  },
  boxVCenter: {
    justifyContent: 'center',
  },
  boxVLeft: {
    justifyContent: 'flex-start',
  },
  boxVRight: {
    justifyContent: 'flex-end',
  },
  boxVTop: {
    justifyContent: 'flex-start',
  },
  itemSpaceBetween: {justifyContent: 'space-between', alignItems: 'center'},
});

// form styles
export const formStyles = StyleSheet.create({
  form: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '90%',
    borderColor: 'teal',
  },
  row: {
    width: '80%',
    marginHorizontal: 'auto',
    marginBottom: 15,
  },
  label: {
    paddingLeft: 10,
    fontSize: 20,
    color: colors.primary.light,
  },
  input: {
    height: 40,
    fontSize: 18,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.primary.main,
    color: colors.primary.light,
  },
  inputError: {
    height: 40,
    fontSize: 18,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.error.dark,
    color: '#ffffff',
  },
  inputPassword: {
    flex: 1,
    height: 40,
    fontSize: 18,
    padding: 10,
    borderWidth: 0,
    color: colors.primary.light,
  },
  inputPasswordError: {
    flex: 1,
    height: 40,
    fontSize: 18,
    padding: 10,
    borderWidth: 0,
    color: '#ffffff',
  },
  passwordWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.primary.main,
  },
  passwordErrorWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.error.dark,
  },
  passwordIcon: {
    fontSize: 25,
    color: colors.primary.light,
    marginRight: 5,
  },
  errorMessage: {
    color: 'red',
    fontSize: 15,
    paddingLeft: 10,
  },
  formMessage: {
    color: '#000000',
    alignItems: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    borderRadius: 10,
    padding: 4,
  },
});

// text styles
export const textStyles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 800,
    marginTop: 5,
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: 800,
    textTransform: 'capitalize',
  },
  link: {
    fontSize: 20,
    color: colors.secondary.main,
    fontWeight: 500,
  },
  text1: {
    fontSize: 20,
    fontWeight: 400,
  },
  text2: {
    fontSize: 20,
    fontWeight: 400,
  },
  textCenter: {
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginHorizontal: 20,
    marginVertical: 10,
    backgroundColor: colors.error.main,
    borderRadius: 8,
  },
});
