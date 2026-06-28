import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import './styles/global.css';

function App() {
  return (
    <>
      <Home />
      <ToastContainer position="bottom-right" />
    </>
  );
}

export default App;
