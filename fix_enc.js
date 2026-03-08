const fs = require('fs');
const file = 'c:/College/SEM 4/MarketMitra AI/src/App.jsx';

try {
    let content = fs.readFileSync(file, 'utf8');
    let fixedContent = Buffer.from(content, 'latin1').toString('utf8');

    // also fix trailing braces left from slice
    const target = "  };\n  }\n}\n\n/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
    const replacement = "\n  );\n}\n\n/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

    if (fixedContent.includes(target) || content.includes(target)) {
        console.log('Found double braces, replacing.');
    }

    // Actually, let's just use regex to replace the specific area safely
    // Since we might not match the exact spaces if it was corrupted

    fixedContent = fixedContent.replace(/\s+\}\s+\}\s+\/\*/g, '\n\n/*');

    // Wait, let's check if the latin1 trick worked. If "ðŸ" became "ðŸ" again or "📞".
    if (fixedContent.includes('📞')) {
        console.log('Successfully recovered emojis!');
    } else {
        // maybe content was already utf8 but mangled? we will just use regex to fix it
        console.log('Did not find 📞, fallback to direct replacement');
        // direct regex replace for common ones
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
            .replace(/\s+\}\s+\}\s+\/\* â” /g, '\n\n/* ━');
    }

    // Save the fixed file
    fs.writeFileSync(file, fixedContent, 'utf8');
    console.log('Fixed encoding and trailing braces.');
} catch (e) {
    console.error(e);
}
