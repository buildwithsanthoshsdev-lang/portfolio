const fs = require('fs');
const files = ['src/styles/Project.css', 'src/pages/Project.jsx'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        content = content.replace(/font-size:\s*'?([\d.]+)px'?/g, (match, p1) => {
            let size = parseFloat(p1);
            let newSize = (size * 0.85).toFixed(1);
            if (newSize.endsWith('.0')) newSize = newSize.slice(0, -2);
            // Reconstruct based on if it had quotes
            if (match.includes("'")) {
                return `fontSize: '${newSize}px'`;
            } else {
                return `font-size: ${newSize}px`;
            }
        });

        // Also handle fontSize: '13px' in jsx which might match differently
        content = content.replace(/fontSize:\s*'([\d.]+)px'/g, (match, p1) => {
            let size = parseFloat(p1);
            let newSize = (size * 0.85).toFixed(1);
            if (newSize.endsWith('.0')) newSize = newSize.slice(0, -2);
            return `fontSize: '${newSize}px'`;
        });

        fs.writeFileSync(file, content);
        console.log(`Updated ${file}`);
    }
});
