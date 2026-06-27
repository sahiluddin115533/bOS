const fs = require('fs');
const path = require('path');

const emojiMap = {
  '👑': 'Crown',
  '🏢': 'Building2',
  '📊': 'BarChart3',
  '👔': 'Briefcase',
  '🛒': 'ShoppingCart',
  '🏭': 'Factory',
  '📦': 'Package',
  '📋': 'ClipboardList',
  '🚛': 'Truck',
  '💰': 'BadgeDollarSign',
  '👥': 'Users',
  '🤝': 'Handshake',
  '🚗': 'Car',
  '🛍️': 'ShoppingBag',
  '👁️': 'Eye',
  '⏳': 'Hourglass',
  '🔌': 'Plug',
  '💻': 'Code',
  '🔍': 'Search',
  '👤': 'User',
  '🤖': 'Bot',
  '🔮': 'Sparkles',
  '📈': 'TrendingUp',
  '💵': 'Banknote',
  '↩️': 'Undo2',
  '✅': 'CheckCircle2',
  '❌': 'XCircle',
  '⭐': 'Star',
  '⛽': 'Fuel',
  '📱': 'Smartphone',
  '📷': 'Camera',
  '🔑': 'Key',
  '🔢': 'Hash',
  '👆': 'Fingerprint',
  '😊': 'Smile',
  '🔵': 'Circle',
  '📧': 'Mail',
  '🔒': 'Lock',
  '⚠️': 'AlertTriangle',
  '🔴': 'CircleAlert',
  '🟡': 'AlertCircle',
  '🟢': 'CheckCircle2',
  '📝': 'FileText',
  '⚙️': 'Settings',
  '🔐': 'ShieldCheck',
  '🗑️': 'Trash2',
  '⚡': 'Zap',
  '👋': 'Hand',
  '📥': 'Download',
  '✏️': 'Pencil',
  '🖨️': 'Printer',
  '📍': 'MapPin',
  '⚖️': 'Scale',
  '➕': 'Plus',
  '➖': 'Minus'
};

const pagesDir = path.join(__dirname, 'src', 'pages');
const layoutDir = path.join(__dirname, 'src', 'components', 'layout');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  let importedIcons = new Set();

  for (const [emoji, comp] of Object.entries(emojiMap)) {
    // 1. icon: 'emoji' -> icon: <Icon size={16} />
    const regexIconField = new RegExp(`icon:\\s*'${emoji}'`, 'g');
    if (regexIconField.test(content)) {
      content = content.replace(regexIconField, `icon: <${comp} size={16} />`);
      importedIcons.add(comp);
    }
    
    // 2. label: 'emoji Text' -> label: <><Icon size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Text</>
    const regexLabelField = new RegExp(`label:\\s*'${emoji}\\s+([^']+)'`, 'g');
    if (regexLabelField.test(content)) {
      content = content.replace(regexLabelField, `label: <><${comp} size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> $1</>`);
      importedIcons.add(comp);
    }

    // 3. JSX Text emoji like <h1>emoji Title</h1> -> <h1><Icon size={24} /> Title</h1>
    const regexJSXText = new RegExp(`>\\s*${emoji}\\s*([^<]*)<`, 'g');
    if (regexJSXText.test(content)) {
      content = content.replace(regexJSXText, (match, text) => {
        return `><${comp} size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> ${text}<`;
      });
      importedIcons.add(comp);
    }

    // 4. Standalone emoji in text >emoji< -> ><Icon size={18} /><
    const regexStandaloneJSX = new RegExp(`>\\s*${emoji}\\s*<`, 'g');
    if (regexStandaloneJSX.test(content)) {
      content = content.replace(regexStandaloneJSX, `><${comp} size={18} /><`);
      importedIcons.add(comp);
    }
    
    // 5. Template literal string like `emoji text` -> `<Icon/> text`
    // Difficult to replace safely without breaking syntax.
  }

  // Quick manual overrides for specific cases
  if (content.includes('✕')) {
     content = content.replace(/>✕</g, '><X size={18} /><');
     importedIcons.add('X');
  }

  if (content !== original) {
    // Check if lucide-react is already imported
    const importRegex = /import\s+{([^}]+)}\s+from\s+'lucide-react';/;
    const match = content.match(importRegex);
    
    if (match) {
      const existing = match[1].split(',').map(s => s.trim());
      for (const ex of existing) importedIcons.add(ex);
      const newImport = `import { ${Array.from(importedIcons).join(', ')} } from 'lucide-react';`;
      content = content.replace(importRegex, newImport);
    } else {
      const imports = Array.from(importedIcons).join(', ');
      if (imports.length > 0) {
        const importStmt = `import { ${imports} } from 'lucide-react';\n`;
        content = importStmt + content;
      }
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated:', filePath);
  }
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      processFile(fullPath);
    }
  }
}

processDirectory(pagesDir);
// processDirectory(layoutDir); // Already updated layout manually
console.log('Done.');
