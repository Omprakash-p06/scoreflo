import { getCurrentSystem } from '../utils/gradingSystems';

export default function GradeInfoCard() {
    return (
        <aside className="grade-key">
            <h2>Grade scale</h2>
            <table><thead><tr><th>Grade</th><th>Marks</th><th>Points</th></tr></thead>
                <tbody>{getCurrentSystem().gradeScale.map(({ letter, minMarks, maxMarks, point }) => (
                    <tr key={letter}><th>{letter}</th><td>{minMarks}–{maxMarks}</td><td>{point}</td></tr>
                ))}</tbody>
            </table>
            <p>SGPA is the credit-weighted average of your grade points.</p>
        </aside>
    );
}
