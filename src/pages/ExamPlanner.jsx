import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaClock, FaBook, FaChartLine, FaCalendarAlt } from 'react-icons/fa';
import { generateStudySchedule } from '../utils/schedulerLogic';
import { analyzeFeasibility } from '../utils/sgpaLogic';
import styles from '../App.module.css';
import WorksheetHeader from '../components/WorksheetHeader';

export default function ExamPlanner() {
    const [subjects, setSubjects] = useState([]);
    const [examDate, setExamDate] = useState('');
    const [gapDays, setGapDays] = useState(2);
    const [dailyHours, setDailyHours] = useState(6);
    const [plan, setPlan] = useState(null);
    const [analysis, setAnalysis] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('sgpa_subjects');
        if (saved) {
            try {
                setSubjects(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse saved subjects:', e);
            }
        }
    }, []);

    // Calculate days until exam
    const getDaysUntilExam = () => {
        if (!examDate) return 0;
        const today = new Date();
        const exam = new Date(examDate);
        today.setHours(0, 0, 0, 0);
        exam.setHours(0, 0, 0, 0);
        return Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
    };

    // Calculate total exam duration based on subjects and gap
    const getTotalExamDuration = () => {
        if (subjects.length === 0) return 0;
        return subjects.length + (subjects.length - 1) * gapDays;
    };

    // Update analysis when inputs change
    useEffect(() => {
        if (subjects.length > 0 && examDate) {
            setAnalysis(analyzeFeasibility(subjects, examDate, dailyHours));
        }
    }, [subjects, examDate, dailyHours]);

    const handleGenerate = () => {
        const daysLeft = getDaysUntilExam();
        const result = generateStudySchedule(subjects, daysLeft, dailyHours);
        setPlan(result);
    };

    const daysLeft = getDaysUntilExam();
    const totalExamDays = getTotalExamDuration();

    return (
        <div className={styles.layout}>

            <WorksheetHeader title="Exam" emphasis="planner." description="Choose your first exam date and daily study time to divide the available hours between subjects."
                metric="Until first exam" value={examDate ? Math.max(0, daysLeft) : '—'} unit="days" />
            <main id="workspace" className="planner-workspace">
                {!subjects.length ? <section className={styles.card}>
                    <h2>Your study schedule</h2><p>Add your semester subjects to start allocating study time.</p>
                    <Link className="btn" to="/">Add subjects</Link>
                </section> : <>
                    <section className={styles.card}>
                        <h2>Exam dates &amp; hours</h2>
                        <div className="plan-fields">
                            <label>First exam date<input type="date" value={examDate} onChange={e => { setExamDate(e.target.value); setPlan(null); }} /></label>
                            <label>Days between exams<input type="number" min="0" max="10" value={gapDays} onChange={e => setGapDays(Math.max(0, Math.min(10, Number(e.target.value))))} /></label>
                            <label>Daily study time · {dailyHours}h<input type="range" min="1" max="16" value={dailyHours} onChange={e => { setDailyHours(Number(e.target.value)); setPlan(null); }} /></label>
                        </div>
                        {examDate && <div className="plan-summary">
                            <p>{subjects.length} subject{subjects.length === 1 ? '' : 's'} · {totalExamDays} exam day{totalExamDays === 1 ? '' : 's'} · {Math.max(0, daysLeft) * dailyHours} available study hours</p>
                            {analysis && <p><strong>{analysis.status}</strong> · {analysis.message}</p>}
                        </div>}
                        <button className="btn" disabled={!examDate || daysLeft <= 0} onClick={handleGenerate}>Generate study schedule</button>
                    </section>
                    {plan && <section className={styles.card} key={JSON.stringify(plan)}>
                        <h2>Study schedule</h2><p>{plan.totalAvailableHours} hours available</p>
                        {plan.schedule.map(item => <article className="allocation" key={item.id}>
                            <h3>{item.name}</h3><strong>{item.hoursPerDay} h/day</strong>
                            <p>{item.allocatedHours} hours total · {item.credits} credits · {item.internalMarks}/50 internals</p>
                        </article>)}
                    </section>}
                </>}
            </main>
        </div>
    );
}
