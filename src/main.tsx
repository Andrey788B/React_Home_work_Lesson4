import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Mantine
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider /* можно настроить тему тут */
      defaultColorScheme="light"
      theme={{ fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif' }}
    >
      <App />
    </MantineProvider>
  </React.StrictMode>
);