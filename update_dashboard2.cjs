const fs = require('fs');
let dashboardContent = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

const lines = dashboardContent.split('\n');
const newLines = [];
let skip = false;
for(let i = 0; i < lines.length; i++) {
   if (lines[i].includes('<div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-2 mt-2">') && lines[i+1].includes('প্রতিদিনের ম্যানপাওয়ার স্ট্যাটাস')) {
       skip = true;
       newLines.push('      <div className="md:col-span-2 mt-2">');
       newLines.push('        <DailyManpowerStatus roster={roster} startDate={startDate} posts={posts} staff={staff} />');
       newLines.push('      </div>');
   }
   
   if (skip && lines[i].includes('<div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">') && lines[i+1].includes('সাম্প্রতিক আপডেট')) {
       skip = false;
   }
   
   if (!skip) {
       newLines.push(lines[i]);
   }
}

fs.writeFileSync('src/components/Dashboard.tsx', newLines.join('\n'));
console.log("Fixed Dashboard");
