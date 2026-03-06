const fs = require('fs');
const path = require('path');

// Routes to recreate with proper structure
const routesDir = './server/routes';

// Simple structure fixer - reads partially broken files and reconstructs them
function fixRouteFile(filePath, routeName) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Remove excessive spaces and try to restore structure
        // Add strategic newlines based on code patterns
        content = content
            .replace(/\) \{ try \{/g, ') {\n    try {')
            .replace(/\} catch \(/g, '\n    } catch (')
            .replace(/\}\);/g, '\n    });\n')
            .replace(/router\./g, '\nrouter.')
            .replace(/module\.exports/g, '\nmodule.exports')
            .replace/(const|let|var) ([a-zA-Z_$][a-zA-Z0-9_$]*) = (?!require|async)/g, '\n$1 $2 =')
            .replace(/return res\./g, '\n            return res.')
            .replace(/res\.(json|status)\(/g, '\n        res.$1(')
            .replace(/\} \} \}/g, '\n    }\n}')
            .replace(/if \(/g, '\n        if (')
            .replace(/\) \{$/gm, ') {')
            // Clean up excessive newlines
            .replace(/\n\n\n+/g, '\n\n');
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✓ Attempted fix for ${path.basename(filePath)}`);
        return true;
    } catch (err) {
        console.error(`✗ Error fixing ${filePath}:`, err.message);
        return false;
    }
}

// Fix all route files
const files = fs.readdirSync(routesDir).filter(f => f.endsWith('.js'));
files.forEach(file => {
    if (file !== 'auth.js') { // Skip auth.js as it's already correct
        const filePath = path.join(routesDir, file);
        fixRouteFile(filePath, file.replace('.js', ''));
    }
});

console.log('\n✓ Route file formatting complete!');
