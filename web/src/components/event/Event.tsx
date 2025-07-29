import {
  Box,
  Button,
  Container,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import EventCard from './EventCard';
import {useNavigate} from 'react-router';
import {useEffect, useState} from 'react';
import EventService from '../../service/EventService';
import CircularLoader from '../shared/CircularLoader';

type CategoryType = {id: string; type: string; description: string};

type EventType = {
  id: string;
  title: string;
  address: string;
  date: string;
  time: string;
  type: string;
  banner: string;
};
type EventListProps = {
  eventList: EventType[] | null;
};

const EventList = ({eventList}: EventListProps) => {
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
          {eventList &&
            eventList.map((item: EventType, index: number) => (
              <EventCard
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

const Event = () => {
  const [eventTypeList, setEventTypeList] = useState<CategoryType[]>([]);
  const [eventList, setEventList] = useState<EventType[]>([]);
  const [filteredList, setFilteredList] = useState<EventType[]>([]);
  const [filter, setFilter] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    if (eventList.length === 0) {
      getEventList();
    }

    if (eventTypeList.length === 0) {
      getEventTypeList();
    }
  }, []);

  const getEventList = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventList();

      if (response.status === 200) {
        setIsLoading(false);
        setEventList(response.data);
        setFilteredList(response.data);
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

  const getEventTypeList = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventTypeList();

      if (response.status === 200) {
        setIsLoading(false);
        setEventTypeList(response.data);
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

  const toggleFilter = (event: React.MouseEvent<HTMLElement>, value: string) => {
    event.preventDefault();

    setFilter(value);

    if (value === '') {
      setFilteredList(eventList);
      return;
    }

    const filteredData = eventList.filter(item => item.type === value);

    setFilteredList(filteredData);
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Events</Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mb: 4,
          }}>
          <ToggleButtonGroup
            color="secondary"
            orientation={isMobile ? 'vertical' : 'horizontal'}
            value={filter}
            exclusive
            aria-label="Platform"
            sx={{
              color: '#000000ff',
              '&:active': {
                color: '#000000ff',
                flexDirection: {xs: 'column', sm: 'column', md: 'row'},
              },
            }}>
            <ToggleButton
              value=""
              onChange={toggleFilter}
              sx={{
                color: 'primary.light',
                '&.Mui-selected': {
                  color: 'white',
                },
              }}>
              {'All'}
            </ToggleButton>

            {eventTypeList.map(item => (
              <ToggleButton
                key={item.id}
                value={item.type}
                onChange={toggleFilter}
                sx={{
                  color: 'primary.light',
                  '&.Mui-selected': {
                    color: 'white',
                  },
                }}>
                {item.type}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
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

      {!isLoading && filteredList.length !== 0 ? (
        <EventList eventList={filteredList} />
      ) : null}
    </>
  );
};

export default Event;
