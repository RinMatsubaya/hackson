import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import SelectGeneration from './components/SelectGeneration';
import GenerationDetail from './components/GenerationDetail';

function App() {
  const [step, setStep] = useState('login');
  const [selectedGen, setSelectedGen] = useState(null);

  const handleLogin = () => setStep('select');
  const handleStart = (gen) => {
    setSelectedGen(gen);
    setStep('detail');
  };

  return (
    <>
      {step === 'login' && <LoginScreen onLogin={handleLogin} />}
      {step === 'select' && <SelectGeneration onStart={handleStart} />}
      {step === 'detail' && <GenerationDetail generation={selectedGen} />}
    </>
  );
}

export default App;
