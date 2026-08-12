const fs = require('fs');
let content = fs.readFileSync('src/utils/rosterAlgorithm.ts', 'utf8');

const search = `        let expectedRole = 'Guard';
        const reqNameLower = req.name.toLowerCase();
        if (req.id.includes('lg') || reqNameLower.includes('লেডি') || reqNameLower.includes('lady') || reqNameLower.includes('female')) {
            expectedRole = 'LadyGuard';
        } else if (req.id.includes('16') || req.id.includes('sup') || reqNameLower.includes('সুপারভাইজর') || reqNameLower.includes('supervisor')) {
            expectedRole = 'Supervisor';
        } else if (req.id.includes('officer') || reqNameLower.includes('officer')) {
            expectedRole = 'Officer';
        }`;

const replace = `        let expectedRole = 'Guard';
        const reqNameLower = req.name.toLowerCase();
        if (req.id === 'lg' || reqNameLower.includes('লেডি') || reqNameLower.includes('lady') || reqNameLower.includes('female')) {
            expectedRole = 'LadyGuard';
        } else if (req.id === '16' || req.id === 'sup' || reqNameLower.includes('সুপারভাইজর') || reqNameLower.includes('supervisor')) {
            expectedRole = 'Supervisor';
        } else if (req.id === 'officer' || reqNameLower.includes('officer')) {
            expectedRole = 'Officer';
        }`;

if (content.includes(search)) {
    content = content.replace(search, replace);
    fs.writeFileSync('src/utils/rosterAlgorithm.ts', content);
    console.log("Cleaned up expectedRole logic");
} else {
    console.log("Could not find expectedRole block");
}
