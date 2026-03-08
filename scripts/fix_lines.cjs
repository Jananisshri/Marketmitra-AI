const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';
let lines = fs.readFileSync(file, 'utf8').split('\n');

// We know the exact problematic lines are 511 to 516 (index 510 to 515).
// Let's verify line 510 is `  );`
if (lines[509].trim() === ');') {
    // Replace lines 510 to 515
    lines.splice(510, 7,
        '',
        '/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
        '   🏠 MAIN APP COMPONENT',
        '   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */'
    );
    fs.writeFileSync(file, lines.join('\n'), 'utf8');
    console.log('Successfully spliced lines by index.');
} else {
    console.log('Line 510 is not ); it is: ' + lines[509]);
}
