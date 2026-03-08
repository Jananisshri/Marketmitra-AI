const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';

try {
    let content = fs.readFileSync(file, 'utf8');
    let fixedContent = Buffer.from(content, 'latin1').toString('utf8');

    if (fixedContent.includes('📞')) {
        console.log('Successfully recovered emojis via latin1! The file was double encoded UTF-8.');
    } else {
        console.log('Using regex replace fallback because latin1 decode did not work. It might be irreversibly mangled by powershell Get-Content mapping.');
        // Let's manually replace the known mojibake using the original bytes that powershell messed up
        fixedContent = content
            .replace(/ðŸ“ž/g, '📞')
            .replace(/âœ¨/g, '✨')
            .replace(/ðŸ› /g, '🛍️')
            .replace(/ðŸ’°/g, '💰')
            .replace(/ðŸš€/g, '🚀')
            .replace(/ðŸ“¸/g, '📸')
            .replace(/âœ…/g, '✅')
            .replace(/🖼️/g, '🖼️')
            .replace(/ðŸ“‹/g, '📋')
            .replace(/ðŸ” /g, '🔍')
            .replace(/ðŸŽ‰/g, '🎉')
            .replace(/ðŸŽŠ/g, '🎊')
            .replace(/ðŸŒ¿/g, '🌿')
            .replace(/ðŸŒ¾/g, '🌾')
            .replace(/ðŸ·/g, '🪷')
            .replace(/ðŸª”/g, '🪔')
            .replace(/â„¢/g, '™')
            .replace(/ðŸ’Ž/g, '💎')
            .replace(/ðŸ‘—/g, '👗')
            .replace(/â¢/g, '✦')
            .replace(/â—†/g, '◆')
            .replace(/âš¡/g, '⚡')
            .replace(/â–¶/g, '▶')
            .replace(/â¡/g, '❈')
            .replace(/âš ï¸ /g, '⚠️')
            .replace(/â† /g, '←')
            .replace(/â— /g, '●')
            // and fix the trailing braces and weird block comment header
            .replace(/\s*\}\n\}\n\/\* â”[\sâ”]+\*\//g, '\n\n/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n   🏠 MAIN APP COMPONENT\n   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */')
            .replace(/\s*\}\n\}\n\/\* ━[\s━]+\*\//g, '\n\n/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n   🏠 MAIN APP COMPONENT\n   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */');
    }

    // Remove trailing braces precisely if they are before MAIN APP COMPONENT
    fixedContent = fixedContent.replace(/};\s*}\s*}\s*\/\* ━/g, ');\n\n/* ━');

    fs.writeFileSync(file, fixedContent, 'utf8');
    console.log('Done.');
} catch (e) {
    console.error(e);
}
