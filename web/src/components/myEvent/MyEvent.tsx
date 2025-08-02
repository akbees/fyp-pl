import {Box, Button, Container, Typography} from '@mui/material';
import MyEventCard from './MyEventCard';
import {useNavigate} from 'react-router';
import {useEffect, useState} from 'react';
import EventService from '../../service/EventService';
import CircularLoader from '../shared/CircularLoader';

type MyEventType = {
  id: string;
  title: string;
  address: string;
  date: string;
  time: string;
  type: string;
  banner: string;
};
type MyEventListProps = {
  myEventList: MyEventType[] | null;
};

const MyEventList = ({myEventList}: MyEventListProps) => {
  const getDate = (timestamp: string): string => {
    return timestamp.substring(0, 10);
  };

  const getTime = (timestamp: string): string => {
    return timestamp.substring(11, 16);
  };

  return (
    <>
      <Container>
        <Box>
          {myEventList &&
            myEventList.map((item: MyEventType, index: number) => (
              <MyEventCard
                key={index}
                id={item.id}
                title={item.title}
                address={item.address}
                date={getDate(item.date)}
                time={getTime(item.date)}
                type={item.type}
                banner={item.banner}
              />
            ))}
        </Box>
      </Container>
    </>
  );
};

const MyEvent = () => {
  const navigate = useNavigate();
  const [myEventList, setMyEventList] = useState<MyEventType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (myEventList.length === 0) {
      getMyEventList();
    }
  }, []);

  const getMyEventList = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getOrganizerEventList();

      if (response.status === 200) {
        setIsLoading(false);
        setMyEventList(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError(error.message);
    }
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">My Event</Typography>
          <Box sx={{alignContent: 'space-around'}}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate('/my-event/create')}>
              Create Event
            </Button>
          </Box>
        </Box>

        {error !== null ? (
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
              {error}
            </Typography>
          </Box>
        ) : null}
      </Container>

      {isLoading && error === null ? <CircularLoader /> : null}

      {!isLoading && myEventList.length !== 0 ? (
        <MyEventList myEventList={myEventList} />
      ) : null}
    </>
  );
};

export default MyEvent;
