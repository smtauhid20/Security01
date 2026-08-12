const fs = require('fs');
let content = fs.readFileSync('src/utils/rosterAlgorithm.ts', 'utf8');

const search = `        if (staffIndex === -1) staffIndex = 0;
        
        const staff = availableStaff.splice(staffIndex, 1)[0];`;

const replace = `        if (staffIndex === -1) {
          // No suitable staff found for this post (e.g., needed Guard but only Supervisor left)
          break; 
        }
        
        const staff = availableStaff.splice(staffIndex, 1)[0];`;

if (content.includes(search)) {
    content = content.replace(search, replace);
    fs.writeFileSync('src/utils/rosterAlgorithm.ts', content);
    console.log("Fixed staff assignment logic in rosterAlgorithm");
} else {
    console.log("Could not find search block");
}
