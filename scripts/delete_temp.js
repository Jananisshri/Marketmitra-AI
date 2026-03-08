const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';
const lines = fs.readFileSync(file, 'utf8').split('\n');
const start = lines.findIndex(l => l.includes('const ArtisanTemplate = ({ poster }) => ('));
const end = lines.findIndex(l => l.includes('/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')) - 1;
if (start !== -1 && end !== -1 && end > start) {
    lines.splice(start, end - start);
    fs.writeFileSync(file, lines.join('\n'));
    console.log('Removed templates ' + start + ' to ' + end);
} else {
    console.log('Failed to find templates, start: ' + start + ', end: ' + end);
}
