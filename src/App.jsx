import React, { useEffect } from 'react';
import ReactGA from 'react-ga4';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Analytics from './Analytics';
import MainLayout from './MainLayout';
import Publications from './Publications';
import Writing from './Writing';
import { cvPdf } from './content';
import Talks from './Talks';
import NotFound from './NotFound';
import './App.css';

ReactGA.initialize('G-455NTZN4CR');

function LegacyCv() {
  useEffect(() => window.location.replace(cvPdf), []);
  return <p><a href={cvPdf}>Open the CV PDF</a></p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Publications />} />
          <Route path="writing" element={<Writing />} />
          <Route path="posts" element={<Navigate to="/writing" replace />} />
          <Route path="cv" element={<LegacyCv />} />
          <Route path="talk" element={<Talks />} />
          <Route path="talks" element={<Navigate to="/talk" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
