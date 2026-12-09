import { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaFileImport } from 'react-icons/fa';
import SubjectTable from '../components/SubjectTable';
import AddSubjectModal from '../components/AddSubjectModal';
import ImportModal from '../components/ImportModal';
import StatsCard from '../components/StatsCard';
import GradeInfoCard from '../components/GradeInfoCard';
import Notification from '../components/Notification';
import styles from '../App.module.css';

const STORAGE_KEY = 'sgpa_subjects';

function Dashboard() {
    const [subjects, setSubjects] = useState(() => {
        try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(saved) ? saved : []; }
        catch { return []; }
    });
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [notification, setNotification] = useState(null);
    // Save subjects to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
    }, [subjects]);

    // Show notification
    const showNotification = useCallback((message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    }, []);

    // Add subject(s)
    const addSubject = useCallback((subject) => {
        setSubjects(prev => [...prev, {
            ...subject,
            id: Date.now() + Math.random(),
            seeMarks: undefined
        }]);
        showNotification('Subject added successfully!', 'success');
    }, [showNotification]);

    // Add multiple subjects (bulk import)
    const addSubjects = useCallback((newSubjects) => {
        setSubjects(prev => [...prev, ...newSubjects]);
        showNotification(`${newSubjects.length} subject${newSubjects.length > 1 ? 's' : ''} imported!`, 'success');
    }, [showNotification]);

    // Add empty row
    const addEmptyRow = useCallback(() => {
        setSubjects(prev => [...prev, {
            id: Date.now() + Math.random(),
            name: 'New Subject',
            credits: 3,
            internalMarks: 0,
            desiredGrade: '',
            seeMarks: undefined
        }]);
        showNotification('Empty row added', 'info');
    }, [showNotification]);

    // Update subject
    const updateSubject = useCallback((id, updates) => {
        setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    }, []);

    // Delete subject
    const deleteSubject = useCallback((id) => {
        setSubjects(prev => prev.filter(s => s.id !== id));
        showNotification('Subject removed', 'success');
    }, [showNotification]);

    // Duplicate subject
    const duplicateSubject = useCallback((id) => {
        const subject = subjects.find(s => s.id === id);
        if (subject) {
            setSubjects(prev => [...prev, {
                ...subject,
                id: Date.now() + Math.random(),
                name: `${subject.name} (Copy)`
            }]);
            showNotification('Subject duplicated', 'success');
        }
    }, [subjects, showNotification]);

    return (
        <div className={styles.layout}>
            <header className={styles.header} data-enter>
                <img src="/scoreflo.png" alt="ScoreFlo" className={styles.logo} />
                <span className={styles.college}>MADE FOR RAMAIAH STUDENTS</span>
                <h1>Your semester,<br /><em>in your hands.</em></h1>
                <p className={styles.subtitle}>Add your subjects, set a goal, and see the marks you need to get there.</p>
                <a href="#subjects" className={styles.jump}>Plan your semester <span>↓</span></a>
            </header>
            <main className={styles.container}>
                <section className={styles.card} id="subjects">
                    <div className={styles.cardHeader}>
                        <div><span className={styles.eyebrow}>YOUR WORKSPACE · MSRIT</span><h2 className={styles.cardTitle}>Semester subjects</h2><p className={styles.helper}>Your changes are saved on this device.</p></div>
                        <div className={styles.cardActions}>
                            <button className="btn small secondary" onClick={() => setIsImportModalOpen(true)}><FaFileImport /> Bulk import</button>
                            <button className="btn" onClick={() => setIsAddModalOpen(true)}><FaPlus /> Add subject</button>
                        </div>
                    </div>
                    <SubjectTable subjects={subjects} onUpdate={updateSubject} onDelete={deleteSubject} onDuplicate={duplicateSubject} />
                    {subjects.length > 0 && <button className={`btn secondary ${styles.addRow}`} onClick={addEmptyRow}><FaPlus /> Add another subject</button>}
                    <StatsCard subjects={subjects} onUpdate={updateSubject} />
                </section>
                <GradeInfoCard />
            </main>
            <AddSubjectModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={addSubject} />
            <ImportModal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} onImport={addSubjects} />
            <Notification notification={notification} />
        </div>
    );
}
export default Dashboard;
