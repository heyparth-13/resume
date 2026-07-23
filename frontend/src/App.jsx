import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ResumeProvider } from './context/ResumeContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

// Pages
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Builder } from './pages/Builder';
import { Preview } from './pages/Preview';
import { Analyzer } from './pages/Analyzer';
import { JobMatch } from './pages/JobMatch';
import { CoverLetter } from './pages/CoverLetter';
import { TemplatesPage } from './pages/TemplatesPage';
import { BonusTools } from './pages/BonusTools';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <ResumeProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/builder" element={<Builder />} />
                <Route path="/preview" element={<Preview />} />
                <Route path="/analyzer" element={<Analyzer />} />
                <Route path="/job-match" element={<JobMatch />} />
                <Route path="/cover-letter" element={<CoverLetter />} />
                <Route path="/templates" element={<TemplatesPage />} />
                <Route path="/bonus-tools" element={<BonusTools />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ResumeProvider>
    </ThemeProvider>
  );
}
