import { allStaff, postRequirements } from './src/data';
import { generateWeeklyRoster } from './src/utils/rosterAlgorithm';

// Force an extreme shortage: put all guards on full week leave except the supervisor
const leaves = allStaff.filter(s => s.role === 'Guard').map(s => ({
    id: `l-${s.id}`,
    staffId: s.id,
    type: 'CL',
    startDate: '2026-08-01', // full week
    weekNumber: 1
}));

const roster = generateWeeklyRoster(1, '2026-08-01', allStaff, postRequirements, leaves as any, []);

const cShift = roster.filter(r => r.assignedShift === 'C');
console.table(cShift.map(r => ({ name: r.staffName, post: r.assignedPost, role: r.role })));
