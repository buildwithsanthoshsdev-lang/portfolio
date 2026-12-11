const fs = require('fs');

const cssFile = 'src/styles/Project.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    
    // Replace the huge clamp font size with a very small size since they said "just decrease"
    css = css.replace(/font-size:\s*clamp\(32px,\s*8vw,\s*42px\)\s*!important;\n\s*line-height:\s*1\.2\s*!important;/g, "font-size: 0.95rem !important;\n        line-height: 1.3 !important;");
    
    fs.writeFileSync(cssFile, css);
    console.log('Decreased mobile media query size for Project banner title');
}
