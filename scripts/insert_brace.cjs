const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';
let lines = fs.readFileSync(file, 'utf8').split('\n');
if (lines[509].trim() === ');') {
    lines.splice(510, 0, '};');
    fs.writeFileSync(file, lines.join('\n'), 'utf8');
    console.log('Inserted }; at line 511');
} else {
    console.log('Line 510 is not ); it is: ' + lines[509]);
}
