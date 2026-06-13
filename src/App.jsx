import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import RouterPage from './components/Global/RouterPage';
import PageLoader from './components/Global/PageLoader';
import SplashScreen from './components/Global/SplashScreen';
import { ToastContainer } from 'react-toastify';

const App = () => {
  const { isLoading } = useSelector((state) => state.loading);
  const theme = useSelector((state)=> state?.toggleThemeSlice?.theme);
  const [splashDone, setSplashDone] = useState(false);

  return (
    <div className={`${theme}`}>
      {!splashDone && <SplashScreen onFinish={() => setSplashDone(true)} />}
      {isLoading && <PageLoader />}
      <ToastContainer />
      <RouterPage />
    </div>
  );
};

export default App;
