import {Box, Card, CardContent, Container, Typography} from '@mui/material';
import {useEffect, useState} from 'react';
import AdminService from '../../service/AdminService';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import EventNoteIcon from '@mui/icons-material/EventNote';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import QrCodeIcon from '@mui/icons-material/QrCode';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import CircularLoader from '../shared/CircularLoader';

type DashboardStatsType = {
  userCount: number;
  eventTypeCount: number;
  eventCount: number;
  bookingCount: number;
  ticketCount: number;
  systemLogCount: number;
};
const Dashboard = () => {
  const [dashboardStats, setDashboardStats] = useState<DashboardStatsType | null>(null);
  const [errorMessage, setErrorMessage] = useState<String | null>(null);
  const [isLoading, setIsloading] = useState<boolean | null>(false);

  useEffect(() => {
    getDashboardStats();
  }, []);

  const getDashboardStats = async () => {
    try {
      setIsloading(true);
      const response = await AdminService.getDashboardStats();

      if (response.status === 200) {
        setIsloading(false);
        setDashboardStats(response.data);
      }
    } catch (error: any) {
      setIsloading(false);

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
          <Typography variant="h3">Admin Dashboard</Typography>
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

        {dashboardStats !== null ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-around',
              flexWrap: 'wrap',
              gap: 2,
              mt: 5,
            }}>
            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <MonitorHeartIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    System Logs
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.systemLogCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <AccountBoxIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    Users
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.userCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <EventAvailableIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    Event Types
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.eventTypeCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <EventNoteIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    Events
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.eventCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <QrCodeIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    Tickets
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.ticketCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                width: 150,
                borderRadius: 3,
                boxShadow: 3,
                p: 1,
              }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}>
                <BookmarkIcon fontSize="large" color="primary" />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1" color="secondary.light">
                    Bookings
                  </Typography>
                  <Typography variant="h6" color="primary.light" fontWeight="bold">
                    {dashboardStats.bookingCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ) : null}
      </Container>
    </>
  );
};

export default Dashboard;
