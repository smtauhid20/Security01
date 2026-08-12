import { allStaff, postRequirements } from './src/data';

const shift = 'C';
// Let's filter available staff for C shift on a Sunday
// On Sunday, Md. Sakib Miah is OFF
const availableStaff = allStaff.filter(s => s.permanentGroup === shift && String(s.offDay).trim().toLowerCase() !== 'sunday');

console.log("Total available C shift on Sunday:", availableStaff.length);
console.log("Available Roles:", availableStaff.map(s => s.role));

// Try to assign "Device Checker"
const req = postRequirements.find(p => p.name === 'Device Checker')!;
let staffIndex = availableStaff.findIndex(s => s.subSection === req.name || s.subSection?.includes(req.name) || req.name.includes(s.subSection || '----'));
console.log("Priority 1 Index:", staffIndex);

if (staffIndex === -1) {
    staffIndex = availableStaff.findIndex(s => s.role === 'Guard');
}
console.log("Priority 2 (Guard) Index:", staffIndex);

if (staffIndex !== -1) {
    console.log("Assigned:", availableStaff[staffIndex].name, "Role:", availableStaff[staffIndex].role);
}
