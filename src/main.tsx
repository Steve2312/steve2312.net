import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './config/i18n.ts';
import ThemeProvider from './components/ThemeProvider.tsx';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <ThemeProvider>
            <React.Suspense>
                <App />
            </React.Suspense>
        </ThemeProvider>
    </React.StrictMode>
);
