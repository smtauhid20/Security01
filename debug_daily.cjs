require('ts-node').register();
const React = require('react');
const { generateWeeklyRoster } = require('./src/utils/rosterAlgorithm.ts');
const { allStaff, postRequirements } = require('./src/data.ts');

const startDate = '2026-08-08';
const roster = generateWeeklyRoster(2, startDate, allStaff, postRequirements, [], []);

// Re-implement the count logic to see what it outputs
const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    return {
    iso: d.toISOString().split('T')[0],
    date: d,
    dayStr: d.toLocaleDateString('en-US', { weekday: 'long' })
    };
});

const result = days.map(day => ({ iso: day.iso, A: 0, B: 0, C: 0, A_staff: [], B_staff: [], C_staff: [] }));

allStaff.forEach(s => {
    const rEntries = roster.filter(r => r.staffId === s.id);
    if (rEntries.length === 0) return;
    
    days.forEach((day, idx) => {
        let activeEntry = rEntries.find(r => r.isReplacement);
        if (!activeEntry) activeEntry = rEntries.find(r => !r.isShiftChange && !r.isReplacement) || rEntries[0];
        
        let isOff = false;
        if (activeEntry.assignedShift === 'Leave') isOff = true;
        if (activeEntry.offDay && activeEntry.offDay.trim().toLowerCase() === day.dayStr.toLowerCase()) isOff = true;
        
        if (!isOff) {
            const isCurrentlyReliever = activeEntry.assignedShift === 'Reliever' || (s.permanentGroup === 'Reliever' && !activeEntry.isShiftChange && !activeEntry.isReplacement);
            
            if (!isCurrentlyReliever) {
                if (['A', 'B', 'C'].includes(activeEntry.assignedShift)) {
                    result[idx][activeEntry.assignedShift]++;
                    result[idx][activeEntry.assignedShift + '_staff'].push(s.name);
                }
            } else {
                // Reliever logic...
                // Mock it to 'A' for now just to see if the base shifts are missing
            }
        }
    });
});

console.log("C shift count for Saturday:", result[0].C);
console.log("C shift staff for Saturday:", result[0].C_staff);
