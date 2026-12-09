import { NavLink } from 'react-router-dom';
import { FaCalculator, FaCalendarAlt } from 'react-icons/fa';

export default function GlassDock() {
    return <nav className="app-nav" aria-label="Main navigation">
        <NavLink to="/" end><FaCalculator /> <span>Calculator</span></NavLink>
        <NavLink to="/planner"><FaCalendarAlt /> <span>Exam planner</span></NavLink>
    </nav>;
}
