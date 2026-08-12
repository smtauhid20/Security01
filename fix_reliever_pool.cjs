const fs = require('fs');
let content = fs.readFileSync('src/utils/rosterAlgorithm.ts', 'utf8');

const search = `  // Calculate pool targets allowing for off-days (approx * 7/6)
  const poolTargetA = Math.ceil(TARGET_A * 1.17);
  const poolTargetB = Math.ceil(TARGET_B * 1.17);
  const poolTargetC = Math.ceil(TARGET_C * 1.17);

  unassignedRelievers.forEach(r => {
    if (shiftPools.A.length < poolTargetA) {
      shiftPools.A.push(r);
    } else if (shiftPools.B.length < poolTargetB) {
      shiftPools.B.push(r);
    } else if (shiftPools.C.length < poolTargetC) {
      shiftPools.C.push(r);
    } else {
      // If still have extra, distribute them where most needed (lowest ratio)
      const ratioA = shiftPools.A.length / TARGET_A;
      const ratioB = shiftPools.B.length / TARGET_B;
      const ratioC = shiftPools.C.length / TARGET_C;
      
      if (ratioA <= ratioB && ratioA <= ratioC) {
        shiftPools.A.push(r);
      } else if (ratioB <= ratioA && ratioB <= ratioC) {
        shiftPools.B.push(r);
      } else {
        shiftPools.C.push(r);
      }
    }
  });`;

const replace = `  // Keep unassigned relievers in the Reliever pool so they can dynamically cover off-days
  unassignedRelievers.forEach(r => {
      shiftPools.Reliever.push(r);
  });`;

if (content.includes(search)) {
    content = content.replace(search, replace);
    fs.writeFileSync('src/utils/rosterAlgorithm.ts', content);
    console.log("Fixed reliever pool logic");
} else {
    console.log("Could not find search block");
}
