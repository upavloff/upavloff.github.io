import React from 'react';
import ReactGA from 'react-ga4';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Analytics from './Analytics';
import MainLayout from './MainLayout';
import Publications from './Publications';
import Posts from './Posts';
import CV from './CV';
import Talks from './Talks';
import NotFound from './NotFound';
import './App.css';

ReactGA.initialize('G-455NTZN4CR');

export default function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Publications />} />
          <Route path="posts" element={<Posts />} />
          <Route path="cv" element={<CV />} />
          <Route path="talk" element={<Talks />} />
          <Route path="talks" element={<Navigate to="/talk" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
