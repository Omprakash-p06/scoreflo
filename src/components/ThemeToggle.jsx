import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

/**
 * Reads the theme chosen by the inline bootstrap script in index.html.
 * @returns {'light'|'dark'} Active colour theme
 */
function getInitialTheme() {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/**
 * Light/dark switch that keeps the document, the browser chrome and
 * localStorage in sync with the chosen theme.
 */
export default function ThemeToggle() {
    const [theme, setTheme] = useState(getInitialTheme);
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        const themeColour = theme === 'dark' ? '#101412' : '#f6f3eb';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColour);

        try {
            localStorage.setItem('scoreflo_theme', theme);
        } catch {
            // Storage can be blocked; the page still switches for this visit.
        }
    }, [theme]);

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            onClick={() => setTheme(nextTheme)}
        >
            <span className="theme-toggle-icon" key={theme} aria-hidden="true">
                {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </span>
        </button>
    );
}
