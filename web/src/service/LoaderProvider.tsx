import {createContext, FC, PropsWithChildren, useState} from 'react';
import Loader from '../components/shared/Loader';

type LoaderContextType = {
  isLoaderOn: boolean;
  switchLoader: (value: boolean) => void;
};

const LoaderContextDefault = {
  isLoaderOn: false,
  switchLoader: (_value: boolean) => {
    console.warn('loader context value not loaded!');
  },
};

export const LoaderContext = createContext<LoaderContextType>(LoaderContextDefault);

const LoaderProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [isLoaderOn, setLoader] = useState(false);

  const switchLoader = (value: boolean) => {
    setLoader(_prev => value);
  };

  const LoaderContextValue: LoaderContextType = {
    isLoaderOn: isLoaderOn,
    switchLoader: switchLoader,
  };

  return (
    <LoaderContext.Provider value={LoaderContextValue}>
      {isLoaderOn ? <Loader /> : null}
      {children}
    </LoaderContext.Provider>
  );
};

export default LoaderProvider;
