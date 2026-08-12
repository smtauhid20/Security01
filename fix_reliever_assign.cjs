const fs = require('fs');
let content = fs.readFileSync('src/utils/rosterAlgorithm.ts', 'utf8');

const search = `  assignPostsForShift('A', shiftPools.A);
  assignPostsForShift('B', shiftPools.B);
  assignPostsForShift('C', shiftPools.C);
  assignPostsForShift('General', shiftPools.General);`;

const replace = `  assignPostsForShift('A', shiftPools.A);
  assignPostsForShift('B', shiftPools.B);
  assignPostsForShift('C', shiftPools.C);
  assignPostsForShift('General', shiftPools.General);
  assignPostsForShift('Reliever', shiftPools.Reliever);`;

if (content.includes(search)) {
    content = content.replace(search, replace);
    fs.writeFileSync('src/utils/rosterAlgorithm.ts', content);
    console.log("Fixed reliever assignment");
} else {
    console.log("Could not find search block");
}
