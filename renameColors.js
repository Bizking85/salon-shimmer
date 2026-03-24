const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
   let content = fs.readFileSync(filePath, 'utf8');
   content = content.replace(/purple-600/g, 'primary');
   content = content.replace(/purple-700/g, 'primary-hover');
   content = content.replace(/purple-100/g, 'primary-100');
   content = content.replace(/purple-50/g, 'primary-50');
   fs.writeFileSync(filePath, content);
}

function walkArgs(dir) {
   const files = fs.readdirSync(dir);
   files.forEach(f => {
      const full = path.join(dir, f);
      if (fs.statSync(full).isDirectory()) walkArgs(full);
      else if (full.endsWith('.js') || full.endsWith('.jsx')) replaceInFile(full);
   });
}

walkArgs(path.join(__dirname, 'src'));
console.log('Replaced colors successfully.');
