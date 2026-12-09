import { calculateSGPAFromGrades } from '../utils/sgpaLogic';
import { sgpaToPercentage } from '../utils/gradingSystems';

export default function CalculationPanel({ subjects, sgpa }) {
    const { breakdown } = calculateSGPAFromGrades(subjects);
    if (!breakdown.length) return null;
    const credits = breakdown.reduce((total, row) => total + row.credits, 0);
    const points = breakdown.reduce((total, row) => total + row.contribution, 0);
    return (
        <details className="breakdown">
            <summary>Calculation breakdown</summary>
            <dl>{breakdown.map((row, index) => <div key={index}>
                <dt>{row.name} · {row.grade}</dt>
                <dd>{row.credits} credits × {row.point} points = {row.contribution}</dd>
            </div>)}</dl>
            <p>{points} weighted points ÷ {credits} credits = <strong>{sgpa.toFixed(2)} SGPA</strong> (≈ {sgpaToPercentage(sgpa)}%).</p>
        </details>
    );
}
