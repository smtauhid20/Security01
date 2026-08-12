import { allStaff, postRequirements } from './src/data';
import { generateWeeklyRoster } from './src/utils/rosterAlgorithm';

const roster = generateWeeklyRoster(1, '2026-08-01', allStaff, postRequirements, [], []);

// Find Shebli Ahammad
const shebli = roster.find(r => r.staffId === '300045');
console.log("Shebli:", shebli);

// Let's see who is assigned to "security supervisor" in C shift
const supC = roster.filter(r => r.assignedShift === 'C' && r.assignedPost === 'security supervisor');
console.log("Supervisor C:", supC);

// Let's see all assignments in C shift
const allC = roster.filter(r => r.assignedShift === 'C').map(r => ({ id: r.staffId, name: r.staffName, role: r.role, post: r.assignedPost, sub: allStaff.find(s=>s.id===r.staffId)?.subSection }));
console.table(allC);
