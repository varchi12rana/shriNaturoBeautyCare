const fs = require('fs');
const content = fs.readFileSync('c:/shribeauty/mobile/components/services/ImageMapping.ts', 'utf8');
const requires = content.match(/require\('([^']+)'\)/g).map(r => r.replace(/require\('([^']+)'\)/, '$1'));
const path = require('path');
let missing = [];
requires.forEach(req => {
  const relPath = req.replace('@/', '');
  const fullPath = path.join('c:/shribeauty/mobile', relPath);
  if (!fs.existsSync(fullPath)) missing.push(fullPath);
});
console.log('Missing files:', missing);
