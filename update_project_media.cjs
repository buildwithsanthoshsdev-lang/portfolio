const fs = require('fs');

const cssFile = 'src/styles/Project.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    
    // Replace the 1.0rem font-size with the larger home-page-like size
    css = css.replace(/font-size:\s*1\.0rem\s*!important;/g, "font-size: clamp(32px, 8vw, 42px) !important;\n        line-height: 1.2 !important;");
    
    fs.writeFileSync(cssFile, css);
    console.log('Updated mobile media query for Project banner title');
}
