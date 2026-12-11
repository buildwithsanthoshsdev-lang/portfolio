const fs = require('fs');

const cssFile = 'src/styles/Project.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    
    // Revert the huge clamp size back to the small 0.95rem size
    css = css.replace(/font-size:\s*clamp\(32px,\s*8vw,\s*42px\)\s*!important;\n\s*line-height:\s*1\.2\s*!important;/g, "font-size: 0.95rem !important;\n        line-height: 1.3 !important;");
    
    fs.writeFileSync(cssFile, css);
    console.log('Reverted mobile media query size for Project banner title back to small size');
}
