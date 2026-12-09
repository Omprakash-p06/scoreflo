/**
 * ScoreFlo App - Main Router Configuration
 * @description Routes for Dashboard and Exam Planner pages
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import ExamPlanner from './pages/ExamPlanner';
import GlassDock from './components/GlassDock';
import InstallPrompt from './components/InstallPrompt';

/**
 * Main App component with routing
 * @returns {JSX.Element} App with routes, glass dock, and PWA install prompt
 */
function App() {
    return (
        <BrowserRouter>
            <GlassDock />
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/planner" element={<ExamPlanner />} />
            </Routes>
            <InstallPrompt />
        </BrowserRouter>
    );
}

export default App;
