const fs = require('fs');

// 1. Update App.tsx
let appContent = fs.readFileSync('src/App.tsx', 'utf8');
appContent = appContent.replace(
  `<Dashboard staff={staff} posts={posts} leaves={leaves} ots={ots} roster={roster} />`,
  `<Dashboard staff={staff} posts={posts} leaves={leaves} ots={ots} roster={roster} startDate={startDate} />`
);
fs.writeFileSync('src/App.tsx', appContent);

// 2. Update RosterTable.tsx
let rosterContent = fs.readFileSync('src/components/RosterTable.tsx', 'utf8');
rosterContent = rosterContent.replace(
  `import { DailyManpowerStatus } from './DailyManpowerStatus';\n`,
  ``
);
rosterContent = rosterContent.replace(
  `<DailyManpowerStatus roster={roster} startDate={startDate} posts={posts} staff={staff} />\n`,
  ``
);
// In case of slight whitespace difference
rosterContent = rosterContent.replace(/<DailyManpowerStatus roster=\{roster\} startDate=\{startDate\} posts=\{posts\} staff=\{staff\} \/>\s*/g, '');

fs.writeFileSync('src/components/RosterTable.tsx', rosterContent);

// 3. Update Dashboard.tsx
let dashboardContent = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');
dashboardContent = dashboardContent.replace(
  `import { Users, Clock, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';`,
  `import { Users, Clock, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';\nimport { DailyManpowerStatus } from './DailyManpowerStatus';`
);

dashboardContent = dashboardContent.replace(
  `roster: RosterAssignment[];\n}`,
  `roster: RosterAssignment[];\n  startDate: string;\n}`
);

dashboardContent = dashboardContent.replace(
  `export const Dashboard: React.FC<Props> = ({ staff, posts, leaves, ots, roster }) => {`,
  `export const Dashboard: React.FC<Props> = ({ staff, posts, leaves, ots, roster, startDate }) => {`
);

const oldTableStart = `<div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-2 mt-2">`;
const oldTableEnd = `</div>\n      </div>\n      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">`;

const idxStart = dashboardContent.indexOf(oldTableStart);
if (idxStart !== -1) {
  // We need to replace up to the next div
  const idxEnd = dashboardContent.indexOf(oldTableEnd);
  if (idxEnd !== -1) {
     const toReplace = dashboardContent.substring(idxStart, idxEnd);
     dashboardContent = dashboardContent.replace(toReplace, `<div className="md:col-span-2 mt-2">\n        <DailyManpowerStatus roster={roster} startDate={startDate} posts={posts} staff={staff} />\n      </div>`);
  }
}

fs.writeFileSync('src/components/Dashboard.tsx', dashboardContent);
console.log("Updated Dashboard and RosterTable");
