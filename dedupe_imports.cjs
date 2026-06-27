const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

function dedupeImports(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find all lucide-react imports
  const importRegex = /import\s+{([^}]+)}\s+from\s+['"]lucide-react['"];?/g;
  let match;
  let allImports = new Set();
  
  let matchCount = 0;
  while ((match = importRegex.exec(content)) !== null) {
    matchCount++;
    const items = match[1].split(',').map(s => s.trim()).filter(s => s);
    items.forEach(item => allImports.add(item));
  }
  
  if (matchCount > 0) {
    // Remove all existing lucide-react imports
    content = content.replace(importRegex, '');
    
    // Add a single unified import at the top (after the first line or so)
    const unifiedImport = `import { ${Array.from(allImports).join(', ')} } from 'lucide-react';\n`;
    
    // Clean up empty lines left by removal
    content = content.replace(/^\s*[\r\n]/gm, '\n');
    
    content = unifiedImport + content;
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Deduped:', filePath);
  }
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      dedupeImports(fullPath);
    }
  }
}

processDirectory(pagesDir);
// Also check Header and Sidebar
dedupeImports(path.join(__dirname, 'src', 'components', 'layout', 'Header.jsx'));
dedupeImports(path.join(__dirname, 'src', 'components', 'layout', 'Sidebar.jsx'));
console.log('Done deduplicating.');
