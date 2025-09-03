import {Box, Card, Container, Typography} from '@mui/material';
import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import CircularLoader from '../../shared/CircularLoader';
import AdminService from '../../../service/AdminService';

export type LogTrace = {
  file: string;
  line: number;
  function: string;
  class: string;
  type: string;
  args: any[];
};

export type LogContext = {
  code: number;
  file: string;
  line: number;
  trace: LogTrace[];
};

type SystemLogType = {
  id: number;
  levelCode: number;
  levelName: string;
  channel: string;
  message: string;
  context: string;
  occurredAt: string;
};

const ViewSystemLog = () => {
  let {logId} = useParams();
  const [systemLog, setSystemLog] = useState<SystemLogType | null>(null);
  const [logContext, setLogContext] = useState<LogContext | null>(null);
  const [errorMessage, setErrorMessage] = useState<String | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (logId !== undefined && systemLog === null) {
      getSystemLog(logId);
    }
  }, []);

  const getSystemLog = async (id: string) => {
    try {
      setIsLoading(true);
      const response = await AdminService.getSystemLogById(id);

      if (response.status === 200) {
        setIsLoading(false);
        setSystemLog(response.data);

        const contextData: any = JSON.parse(response.data.context);

        if (contextData.context) {
          setLogContext(contextData.context);
        }
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response.status === 500) {
        setErrorMessage(error.response.data.message);
        return;
      }

      setErrorMessage('an error occurred');
    }
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">System Log Details</Typography>
        </Box>

        {errorMessage !== null ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
            }}>
            <Typography
              variant="body1"
              sx={{
                color: '#141414',
                backgroundColor: 'error.main',
                borderRadius: 8,
                textAlign: 'center',
                fontWeight: 'bold',
                px: 1,
              }}>
              {errorMessage}
            </Typography>
          </Box>
        ) : null}

        {isLoading ? <CircularLoader /> : null}

        {systemLog !== null ? (
          <Card sx={{display: 'flex', flexDirection: 'column', mt: 5, p: 5, gap: 1}}>
            <Typography variant="h6" color="secondary.light">
              Log:
            </Typography>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Id:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.id}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Level Code:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.levelCode}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Level Name:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.levelName}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Channel:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.channel}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Message:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.message}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  Occurred At:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {systemLog.occurredAt}
                </Typography>
              </Box>
            </Box>
          </Card>
        ) : null}

        {logContext !== null ? (
          <Card sx={{display: 'flex', flexDirection: 'column', mt: 5, p: 5}}>
            <Typography variant="h6" color="secondary.light">
              Context:
            </Typography>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  code:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {logContext.code}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  line:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {logContext.line}
                </Typography>
              </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'row'}}>
              <Box sx={{width: '15%'}}>
                <Typography
                  variant="body1"
                  color="primary.light"
                  fontWeight="bold"
                  align="right">
                  File:
                </Typography>
              </Box>
              <Box sx={{width: '80%', pl: 3}}>
                <Typography variant="body1" color="primary.light">
                  {logContext.file}
                </Typography>
              </Box>
            </Box>

            <Box sx={{mt: 5}}>
              <Typography variant="h6" color="secondary.light">
                Trace:
              </Typography>
            </Box>

            {logContext.trace.map((row, index) => (
              <Box key={index} sx={{display: 'flex', flexDirection: 'column', mb: 5}}>
                <Box sx={{display: 'flex', flexDirection: 'row'}}>
                  <Box sx={{width: '15%'}}>
                    <Typography
                      variant="body1"
                      color="primary.light"
                      fontWeight="bold"
                      align="right">
                      class:
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%', pl: 3}}>
                    <Typography variant="body1" color="primary.light">
                      {row.class}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{display: 'flex', flexDirection: 'row'}}>
                  <Box sx={{width: '15%'}}>
                    <Typography
                      variant="body1"
                      color="primary.light"
                      fontWeight="bold"
                      align="right">
                      Function:
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%', pl: 3}}>
                    <Typography variant="body1" color="primary.light">
                      {row.function}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{display: 'flex', flexDirection: 'row'}}>
                  <Box sx={{width: '15%'}}>
                    <Typography
                      variant="body1"
                      color="primary.light"
                      fontWeight="bold"
                      align="right">
                      Line:
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%', pl: 3}}>
                    <Typography variant="body1" color="primary.light">
                      {row.line}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{display: 'flex', flexDirection: 'row'}}>
                  <Box sx={{width: '15%'}}>
                    <Typography
                      variant="body1"
                      color="primary.light"
                      fontWeight="bold"
                      align="right">
                      Type:
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%', pl: 3}}>
                    <Typography variant="body1" color="primary.light">
                      {row.type}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{display: 'flex', flexDirection: 'row'}}>
                  <Box sx={{width: '15%'}}>
                    <Typography
                      variant="body1"
                      color="primary.light"
                      fontWeight="bold"
                      align="right">
                      Args:
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%', pl: 3}}>
                    <Typography variant="body1" color="primary.light">
                      {row.args ? JSON.stringify(row.args) : null}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Card>
        ) : null}
      </Container>
    </>
  );
};

export default ViewSystemLog;
