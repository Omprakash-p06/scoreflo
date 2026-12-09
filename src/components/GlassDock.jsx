import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function GlassDock() {
    return (
        <header className="masthead">
            <a className="skip" href="#workspace">Skip to workspace</a>
            <span className="app-name">ScoreFlo</span>
            <nav aria-label="Main navigation">
                <NavLink to="/" end>Calculator</NavLink>
                <NavLink to="/planner">Exam planner</NavLink>
            </nav>
            <ThemeToggle />
        </header>
    );
}
