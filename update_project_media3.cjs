const fs = require('fs');

const cssFile = 'src/styles/Project.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    
    // Replace the small 0.95rem font size with the huge clamp size to match the home page
    css = css.replace(/font-size:\s*0\.95rem\s*!important;\n\s*line-height:\s*1\.3\s*!important;/g, "font-size: clamp(32px, 8vw, 42px) !important;\n        line-height: 1.2 !important;");
    
    fs.writeFileSync(cssFile, css);
    console.log('Increased mobile media query size for Project banner title');
}
