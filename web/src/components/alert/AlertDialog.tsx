import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import {useEffect, useState} from 'react';
import {StyledBackDrop} from '../../theme/StyledBackDrop';

export type AlertDialogProps = {
  isVisible: boolean;
  mode: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  closeAlert?: () => void;
};

const AlertDialog = (props: AlertDialogProps) => {
  const {isVisible, mode, title, message, closeAlert} = props;
  const [modeColor, setModeColor] = useState('');

  useEffect(() => {
    setColor;
  }, [mode]);

  const setColor = () => {
    if (mode === 'info') {
      setModeColor('info.main');
    }

    if (mode === 'success') {
      setModeColor('success.main');
    }

    if (mode === 'warning') {
      setModeColor('warning.main');
    }

    if (mode === 'error') {
      setModeColor('error.main');
    }
  };

  return (
    <>
      <Dialog
        open={isVisible}
        onClose={closeAlert}
        aria-hidden={!isVisible}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        slots={{backdrop: StyledBackDrop}}>
        <DialogTitle id="alert-dialog-title" sx={{color: modeColor}}>
          {title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="alert-dialog-description"
            sx={{width: 300, color: 'primary.light'}}>
            {message}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color={'secondary'}
            onClick={closeAlert}
            autoFocus={isVisible}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AlertDialog;
