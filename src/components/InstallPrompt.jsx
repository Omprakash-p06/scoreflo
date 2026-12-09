/**
 * PWA Install Prompt Component
 * Custom app-side install banner with liquid glass effect
 * Auto-updates when online and works offline
 */
import { useState, useEffect, useCallback } from 'react';
import { FaDownload, FaTimes, FaMobileAlt, FaSync } from 'react-icons/fa';

/**
 * Hook to manage PWA install prompt
 * Captures the beforeinstallprompt event for app-triggered installation
 * @returns {Object} Install state and handlers
 */
function useInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isInstallable, setIsInstallable] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        // Check if already installed (standalone mode)
        const isStandalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true;

        if (isStandalone) {
            setIsInstalled(true);
            return;
        }

        // Capture the install prompt event (app-side trigger)
        const handleBeforeInstall = (event) => {
            // Prevent browser's default mini-infobar
            event.preventDefault();
            // Store the event for later use
            setDeferredPrompt(event);
            setIsInstallable(true);
        };

        // Listen for successful app installation
        const handleAppInstalled = () => {
            setIsInstalled(true);
            setIsInstallable(false);
            setDeferredPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    // Trigger app installation from our custom UI
    const installApp = useCallback(async () => {
        if (!deferredPrompt) {
            return false;
        }

        try {
            // Show native install prompt
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;

            if (outcome === 'accepted') {
                setIsInstallable(false);
                setDeferredPrompt(null);
                return true;
            }
        } catch (error) {
            console.error('Install failed:', error);
        }
        return false;
    }, [deferredPrompt]);

    return { isInstallable, isInstalled, installApp };
}

/**
 * Liquid Glass Install Banner Component
 * Shows only when app is installable (not from browser, from app)
 */
export default function InstallPrompt() {
    const { isInstallable, isInstalled, installApp } = useInstallPrompt();
    const [isDismissed, setIsDismissed] = useState(false);
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [updateAvailable, setUpdateAvailable] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    // Online/Offline detection
    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Listen for service worker updates
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then((registration) => {
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (newWorker) {
                        newWorker.addEventListener('statechange', () => {
                            if (
                                newWorker.state === 'installed' &&
                                navigator.serviceWorker.controller
                            ) {
                                setUpdateAvailable(true);
                            }
                        });
                    }
                });
            });

            // Auto-check for updates when coming online
            const checkForUpdates = () => {
                navigator.serviceWorker.ready.then((registration) => {
                    registration.update();
                });
            };

            window.addEventListener('online', checkForUpdates);
            return () => window.removeEventListener('online', checkForUpdates);
        }
    }, []);

    // Apply update by reloading
    const applyUpdate = useCallback(() => {
        setIsAnimating(true);
        setTimeout(() => {
            window.location.reload();
        }, 300);
    }, []);

    // Handle install button click
    const handleInstall = async () => {
        setIsAnimating(true);
        const success = await installApp();
        setIsAnimating(false);
        if (success) {
            setIsDismissed(true);
        }
    };

    // Handle dismiss with animation
    const handleDismiss = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setIsDismissed(true);
        }, 300);
    };

    // Don't render if installed, dismissed, or not installable
    if (isInstalled || (isDismissed && !updateAvailable) || (!isInstallable && !updateAvailable)) {
        return null;
    }

    // Liquid glass styles
    return (
        <aside className="install-prompt">
            <span>{updateAvailable ? 'A ScoreFlo update is available.' : 'Install ScoreFlo on this device.'}</span>
            <button className="btn" onClick={updateAvailable ? applyUpdate : handleInstall}>{updateAvailable ? 'Refresh' : 'Install'}</button>
            {!updateAvailable && <button className="modal-close" aria-label="Dismiss install prompt" onClick={handleDismiss}>×</button>}
            {!isOnline && <span>Offline</span>}
        </aside>
    );
}
