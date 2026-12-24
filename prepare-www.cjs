
const fs = require('fs');
const path = require('path');

// Folder utama repository
const root = __dirname;

// Folder hasil build
const www = path.join(root, 'www');
const vendor = path.join(www, 'vendor');

// Buat folder www/vendor
fs.mkdirSync(vendor, { recursive: true });

// Salin HTML utama
const htmlSource = path.join(root, 'index.html');
const htmlDestination = path.join(www, 'index.html');

if (!fs.existsSync(htmlSource)) {
  throw new Error('File index.html tidak ditemukan di folder utama.');
}

fs.copyFileSync(htmlSource, htmlDestination);

// Fungsi salin library
function copyFirst(candidates, destination) {
  const found = candidates.find(file => fs.existsSync(file));

  if (!found) {
    throw new Error(
      'Library file not found. Tried: ' + candidates.join(', ')
    );
  }

  fs.copyFileSync(found, path.join(vendor, destination));
}

// Lucide
copyFirst([
  path.join(root, 'node_modules', 'lucide', 'dist', 'umd', 'lucide.min.js'),
  path.join(root, 'node_modules', 'lucide', 'dist', 'lucide.min.js')
], 'lucide.min.js');

// html2canvas
copyFirst([
  path.join(root, 'node_modules', 'html2canvas', 'dist', 'html2canvas.min.js')
], 'html2canvas.min.js');

// jsPDF
copyFirst([
  path.join(root, 'node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js')
], 'jspdf.umd.min.js');

console.log('KwitansiPro: www prepared successfully.');
