import { FaCopy, FaTrash, FaBookOpen } from 'react-icons/fa';
import { allGrades } from '../utils/sgpaLogic';
import styles from './SubjectTable.module.css';

export default function SubjectTable({ subjects, onUpdate, onDelete, onDuplicate }) {
    if (!subjects.length) return <div className={styles.emptyState}><FaBookOpen aria-hidden="true" /><strong>No subjects yet</strong><span>Add your first subject or import a list.</span></div>;

    return <div className={styles.subjectList}>
        {subjects.map((subject, index) => <article className={styles.subject} key={subject.id}>
            <div className={styles.subjectTop}><span>SUBJECT {String(index + 1).padStart(2, '0')}</span><div>
                <button type="button" onClick={() => onDuplicate(subject.id)} aria-label={`Duplicate ${subject.name}`} title="Duplicate subject"><FaCopy /></button>
                <button type="button" onClick={() => onDelete(subject.id)} aria-label={`Remove ${subject.name}`} title="Remove subject"><FaTrash /></button>
            </div></div>
            <div className={styles.fields}>
                <label className={styles.name}>Subject name<input value={subject.name} onChange={e => onUpdate(subject.id, { name: e.target.value })} onBlur={e => !e.target.value.trim() && onUpdate(subject.id, { name: 'Untitled' })} /></label>
                <label>Credits<select value={subject.credits} onChange={e => onUpdate(subject.id, { credits: Number(e.target.value) })}>{[1,2,3,4,5,6].map(c => <option key={c} value={c}>{c}</option>)}</select></label>
                <label>Internal / 50<input type="number" inputMode="numeric" min="0" max="50" value={subject.internalMarks} onChange={e => onUpdate(subject.id, { internalMarks: e.target.value === '' ? '' : Math.min(50, Math.max(0, Number(e.target.value))) })} onBlur={e => e.target.value === '' && onUpdate(subject.id, { internalMarks: 0 })} /></label>
                <label>Target grade<select value={subject.desiredGrade || ''} onChange={e => onUpdate(subject.id, { desiredGrade: e.target.value })}><option value="">Choose</option>{allGrades.map(g => <option key={g}>{g}</option>)}</select></label>
            </div>
        </article>)}
    </div>;
}
