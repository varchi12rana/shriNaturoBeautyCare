const fs = require('fs');
const path = require('path');

const CATEGORIES = ['haircuts', 'hair color', 'treatment', 'hairstyles', 'Makeup', 'Regular Service', 'nails', 'facial'];
let output = 'export const IMAGES: any = {\n';

CATEGORIES.forEach(cat => {
  output += `  '${cat}': [\n`;
  const dirPath = path.join('c:/shribeauty/frontend/public/images', cat);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.jpeg'));
    files.forEach(f => {
      const name = path.parse(f).name;
      output += `    { name: '${name.replace(/'/g, "\\'")}', file: require('@/assets/images/${cat}/${f}') },\n`;
    });
  }
  output += `  ],\n`;
});
output += '};\n';
fs.writeFileSync('c:/shribeauty/mobile/components/services/ImageMapping.ts', output);
