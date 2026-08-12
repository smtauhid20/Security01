import { allStaff, postRequirements } from './src/data';
import { generateWeeklyRoster } from './src/utils/rosterAlgorithm';

const roster = generateWeeklyRoster(3, '2026-08-15', allStaff, postRequirements, [], []);

const shebli = roster.find(r => r.staffId === '300045');
console.log("Shebli:", shebli);

const allC = roster.filter(r => r.assignedShift === 'C').map(r => ({ id: r.staffId, name: r.staffName, role: r.role, post: r.assignedPost, sub: allStaff.find(s=>s.id===r.staffId)?.subSection }));
console.table(allC);
