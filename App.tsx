
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import Hero from './components/Hero';
import DiseaseDetection from './components/DiseaseDetection';
import PostHarvest from './components/PostHarvest';
import Marketplace from './components/Marketplace';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/detect" element={<DiseaseDetection />} />
            <Route path="/harvest" element={<PostHarvest />} />
            <Route path="/market" element={<Marketplace />} />
          </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  );
};

export default App;
