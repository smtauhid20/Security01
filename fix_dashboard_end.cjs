const fs = require('fs');
let content = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

const missingEnd = `      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            সাম্প্রতিক আপডেট
          </h3>
          <div className="text-sm text-slate-600 space-y-3">
            <p>• নতুন স্টাফ অ্যাড বা ডিলিট করতে "স্টাফ ম্যানেজমেন্ট" ব্যবহার করুন।</p>
            <p>• কোন পোস্টের লোকবল পরিবর্তন করতে "পোস্ট ম্যানেজমেন্ট" ব্যবহার করুন।</p>
            <p>• ওভারটাইম এবং ছুটির হিসাব "ছুটি ও ওভারটাইম" ট্যাবে ইনপুট দিন।</p>
            <p>• রোস্টার ট্যাবে ডাইনামিক রোটেশন সহ আপডেট দেখা যাবে।</p>
          </div>
        </div>
      </div>
    </div>
  );
};
`;

content += missingEnd;
fs.writeFileSync('src/components/Dashboard.tsx', content);
