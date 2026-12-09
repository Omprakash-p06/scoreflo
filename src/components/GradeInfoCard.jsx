import { FaInfoCircle } from 'react-icons/fa';
import styles from './GradeInfoCard.module.css';
import { getCurrentSystem } from '../utils/gradingSystems';

export default function GradeInfoCard() {
    const system = getCurrentSystem();
    return (
        <section className={styles.card}>
            <h2 className={styles.title}><FaInfoCircle /> Ramaiah grade scale</h2>
            <div className={styles.gradeChips}>
                {system.gradeScale.map(({ letter, minMarks, maxMarks }) => (
                    <div key={letter} className="grade-chip">
                        <span className="chip-label">{letter}</span>
                        <span className={`chip-grade ${letter.replace('+', 'plus')}`}>
                            {minMarks}–{maxMarks}
                        </span>
                    </div>
                ))}
            </div>
            <div className={styles.formula}>
                <strong>Semester grade point average</strong>
                <span>SGPA = Σ(credits × grade points) / Σ(credits)</span>
                <span className={styles.note}>Approximate percentage = SGPA × 10</span>
            </div>
        </section>
    );
}
