const fs = require('fs');
let content = fs.readFileSync('src/utils/rosterAlgorithm.ts', 'utf8');

const search = `      while (needed > 0 && availableStaff.length > 0) {
        let staffIndex = -1;
        
        // Priority 1: Exact match by subSection for this staff
        staffIndex = availableStaff.findIndex(s => s.subSection === req.name || s.subSection?.includes(req.name) || req.name.includes(s.subSection || '----'));
        
        // Priority 2: Match by role if subSection match fails
        if (staffIndex === -1) {
          if (req.id.includes('lg') || req.name.includes('লেডি') || req.name.includes('Lady') || req.name.includes('Female')) {
            staffIndex = availableStaff.findIndex(s => s.role === 'LadyGuard');
          } else if (req.id.includes('16') || req.id.includes('sup') || req.name.includes('সুপারভাইজর') || req.name.includes('supervisor')) {
            staffIndex = availableStaff.findIndex(s => s.role === 'Supervisor');
          } else if (req.id.includes('officer') || req.name.includes('Officer')) {
            staffIndex = availableStaff.findIndex(s => s.role === 'Officer');
          } else {
            staffIndex = availableStaff.findIndex(s => s.role === 'Guard');
          }
        }`;

const replace = `      while (needed > 0 && availableStaff.length > 0) {
        let staffIndex = -1;
        
        let expectedRole = 'Guard';
        const reqNameLower = req.name.toLowerCase();
        if (req.id.includes('lg') || reqNameLower.includes('লেডি') || reqNameLower.includes('lady') || reqNameLower.includes('female')) {
            expectedRole = 'LadyGuard';
        } else if (req.id.includes('16') || req.id.includes('sup') || reqNameLower.includes('সুপারভাইজর') || reqNameLower.includes('supervisor')) {
            expectedRole = 'Supervisor';
        } else if (req.id.includes('officer') || reqNameLower.includes('officer')) {
            expectedRole = 'Officer';
        }

        // Priority 1: Exact match by subSection for this staff, BUT MUST MATCH ROLE
        staffIndex = availableStaff.findIndex(s => 
            s.role === expectedRole && 
            (s.subSection === req.name || s.subSection?.includes(req.name) || req.name.includes(s.subSection || '----'))
        );
        
        // Priority 2: Match by role if subSection match fails
        if (staffIndex === -1) {
            staffIndex = availableStaff.findIndex(s => s.role === expectedRole);
        }`;

if (content.includes(search)) {
    content = content.replace(search, replace);
    fs.writeFileSync('src/utils/rosterAlgorithm.ts', content);
    console.log("Enforced strict role matching");
} else {
    console.log("Could not find search block");
}
