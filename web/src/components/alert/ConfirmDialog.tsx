import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import {StyledBackDrop} from '../../theme/StyledBackDrop';

export type ConfirmDialogProps = {
  isVisible: boolean;
  title: string;
  message: string;
  acceptHandler?: () => void;
  cancelHandler?: () => void;
};

const ConfirmDialog = (props: ConfirmDialogProps) => {
  const {isVisible, title, message, acceptHandler, cancelHandler} = props;

  return (
    <>
      <Dialog
        open={isVisible}
        aria-hidden={!isVisible}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        slots={{backdrop: StyledBackDrop}}>
        <DialogTitle id="alert-dialog-title" sx={{width: 300, color: 'info.light'}}>
          {title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{color: 'primary.light'}}>
            {message}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color={'success'}
            onClick={acceptHandler}
            autoFocus={isVisible}>
            Yes
          </Button>
          <Button
            variant="contained"
            color={'warning'}
            onClick={cancelHandler}
            autoFocus={isVisible}>
            No
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ConfirmDialog;
