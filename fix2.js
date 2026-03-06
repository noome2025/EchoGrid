const fs = require('fs');
let content = fs.readFileSync('client/src/pages/UsageAnalytics/index.jsx', 'utf8');
content = content.replace(/\\\`\\\\\$\{con\}%\\\`/g, '`${con}%`');
content = content.replace(/\\\`\\\\\$\{gen\}%\\\`/g, '`${gen}%`');
content = content.replace(/\\\\\$\{gen\}/g, '${gen}');
fs.writeFileSync('client/src/pages/UsageAnalytics/index.jsx', content);
console.log('Fixed');
