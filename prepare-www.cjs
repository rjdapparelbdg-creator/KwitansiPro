const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');
const vendor = path.join(www, 'vendor');
fs.mkdirSync(vendor, { recursive: true });
fs.copyFileSync(path.join(root, 'src', 'index.html'), path.join(www, 'index.html'));
function copyFirst(candidates, destination) {
  const found = candidates.find(p => fs.existsSync(p));
  if (!found) throw new Error('Library file not found. Tried: ' + candidates.join(', '));
  fs.copyFileSync(found, path.join(vendor, destination));
}
copyFirst([
  path.join(root, 'node_modules', 'lucide', 'dist', 'umd', 'lucide.min.js'),
  path.join(root, 'node_modules', 'lucide', 'dist', 'lucide.min.js')
], 'lucide.min.js');
copyFirst([path.join(root, 'node_modules', 'html2canvas', 'dist', 'html2canvas.min.js')], 'html2canvas.min.js');
copyFirst([path.join(root, 'node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js')], 'jspdf.umd.min.js');
console.log('www prepared with local HTML and vendor libraries.');
