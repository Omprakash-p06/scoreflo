/**
 * Grading Systems Configuration
 * M S Ramaiah Institute of Technology grading rules
 */

/**
 * All supported grading system presets
 */
export const GRADING_SYSTEMS = {
    // M S Ramaiah Institute of Technology (Default)
    MSRIT: {
        id: 'MSRIT',
        name: 'M S Ramaiah Institute of Technology',
        shortName: 'MSRIT',
        category: 'Karnataka',
        gradeScale: [
            { letter: 'O', point: 10, minMarks: 90, maxMarks: 100, description: 'Outstanding' },
            { letter: 'A+', point: 9, minMarks: 80, maxMarks: 89, description: 'Excellent' },
            { letter: 'A', point: 8, minMarks: 70, maxMarks: 79, description: 'Very Good' },
            { letter: 'B+', point: 7, minMarks: 60, maxMarks: 69, description: 'Good' },
            { letter: 'B', point: 6, minMarks: 55, maxMarks: 59, description: 'Above Average' },
            { letter: 'C', point: 5, minMarks: 50, maxMarks: 54, description: 'Average' },
            { letter: 'P', point: 4, minMarks: 40, maxMarks: 49, description: 'Pass' },
            { letter: 'F', point: 0, minMarks: 0, maxMarks: 39, description: 'Fail' },
        ],
        passingGrade: 'P',
        passingPoint: 4,
        percentageFormula: 'direct', // Percentage = SGPA × 10
        specialGrades: ['I', 'X', 'NE', 'AU', 'AB', 'DX'],
    },


};

/**
 * Get grading systems grouped by category
 * @returns {Object} Systems grouped by category
 */
export function getSystemsByCategory() {
    const categories = {};

    Object.values(GRADING_SYSTEMS).forEach((system) => {
        if (!categories[system.category]) {
            categories[system.category] = [];
        }
        categories[system.category].push(system);
    });

    return categories;
}

/**
 * Get the current grading system from localStorage
 * @returns {Object} Current grading system preset
 */
export function getCurrentSystem() {
    return GRADING_SYSTEMS.MSRIT;
}

/**
 * Save grading system preference
 * @param {string} systemId - System ID to save
 */
export function setCurrentSystem(systemId) {
    if (GRADING_SYSTEMS[systemId]) {
        localStorage.setItem('scoreflo_grading_system', systemId);
    }
}

/**
 * Convert marks to grade using the current system
 * @param {number} marks - Marks obtained (0-100)
 * @param {Object} system - Grading system to use (optional)
 * @returns {Object} Grade object with letter and points
 */
export function marksToGrade(marks, system = null) {
    const currentSystem = system || getCurrentSystem();

    // Handle letter grade input mode
    if (currentSystem.inputMode === 'letterGrade') {
        return null; // User should input grade directly
    }

    for (const grade of currentSystem.gradeScale) {
        if (grade.minMarks !== undefined && grade.maxMarks !== undefined) {
            if (marks >= grade.minMarks && marks <= grade.maxMarks) {
                return {
                    letter: grade.letter,
                    point: grade.point,
                    description: grade.description,
                };
            }
        }
    }

    // Default to fail
    const failGrade = currentSystem.gradeScale.find((g) => g.point === 0);
    return failGrade || { letter: 'F', point: 0, description: 'Fail' };
}

/**
 * Get grade point from letter grade
 * @param {string} letter - Letter grade
 * @param {Object} system - Grading system to use (optional)
 * @returns {number} Grade points
 */
export function letterToPoint(letter, system = null) {
    const currentSystem = system || getCurrentSystem();
    const grade = currentSystem.gradeScale.find((g) => g.letter === letter);
    return grade ? grade.point : 0;
}

/**
 * Calculate percentage from SGPA
 * @param {number} sgpa - SGPA value
 * @param {Object} system - Grading system to use (optional)
 * @returns {number} Percentage
 */
export function sgpaToPercentage(sgpa, system = null) {
    return Math.round((sgpa * 10) * 100) / 100;
}

/**
 * Get classification based on CGPA
 * @param {number} cgpa - CGPA value
 * @param {Object} system - Grading system to use (optional)
 * @returns {string} Classification
 */
export function getClassification(cgpa) {
    if (cgpa >= 7.0) return 'First Class with Distinction (FCD)';
    if (cgpa >= 6.0) return 'First Class (FC)';
    if (cgpa >= 5.0) return 'Second Class (SC)';
    if (cgpa >= 4.0) return 'Pass (PS)';
    return 'Fail';
}

export default GRADING_SYSTEMS;
