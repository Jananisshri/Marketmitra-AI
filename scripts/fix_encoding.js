const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';

// Read the corrupted UTF-8 file
let content = fs.readFileSync(file, 'utf8');

// The file has things like "ðŸ“ž" instead of "📞".
// This happens when UTF-8 bytes are read as Windows-1252/latin1, and then those 
// chars are saved back as UTF-8. To reverse this, we convert the string to a latin1 buffer, 
// which restores the original UTF-8 bytes, and then convert those back to a UTF-8 string:
let fixedContent = Buffer.from(content, 'latin1').toString('utf8');

// Also, the previous slice kept lines 0-510, which means the closing brace for AdPoster was duplicated 
// or something, and maybe an empty line/comment. Let's fix lines 511-512 "  }\n}" 
// that we saw earlier, which shouldn't be there.
fixedContent = fixedContent.replace(/\s*\}\n\}\n\/\* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━/, '\n\n/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

// Save the fixed file
fs.writeFileSync(file, fixedContent, 'utf8');
console.log('Fixed encoding and trailing braces.');
