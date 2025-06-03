import {createContext, useState, PropsWithChildren, FC} from 'react';
import Loader from '../component/Loader';

type LoaderContextType = {
  isLoaderOn: boolean;
  switchLoader: (value: boolean) => void;
};

const LoaderContextDefault = {
  isLoaderOn: false,
  switchLoader: (value: boolean) => {},
};

export const LoaderContext = createContext<LoaderContextType>(LoaderContextDefault);

const LoaderProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [isLoaderOn, setLoader] = useState(false);

  const switchLoader = (value: boolean) => {
    setLoader(value);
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
