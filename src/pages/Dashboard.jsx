import { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaFileImport } from 'react-icons/fa';
import SubjectTable from '../components/SubjectTable';
import AddSubjectModal from '../components/AddSubjectModal';
import ImportModal from '../components/ImportModal';
import StatsCard from '../components/StatsCard';
import GradeInfoCard from '../components/GradeInfoCard';
import Notification from '../components/Notification';
import styles from '../App.module.css';
import WorksheetHeader from '../components/WorksheetHeader';
import { calculateSGPAFromGrades } from '../utils/sgpaLogic';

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

    const { sgpa: projection } = calculateSGPAFromGrades(subjects);
    return (
        <div className={styles.layout}>
            <WorksheetHeader title="SGPA" emphasis="worksheet." description="Enter your subjects and internal marks to plan your grades or try an exam score."
                metric="Projected SGPA" value={subjects.some(s => s.desiredGrade) ? projection.toFixed(2) : '—'} unit="/ 10" progress={projection / 10} />
            <main id="workspace" className={styles.container}>
                <section className={styles.card} id="subjects">
                    <div className={styles.cardHeader}>
                        <div><h2 className={styles.cardTitle}>Subjects <small>{subjects.length}</small></h2><p className={styles.helper}>Your changes are saved on this device.</p></div>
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
