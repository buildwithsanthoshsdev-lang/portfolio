const fs = require('fs');

const cssFile = 'src/styles/Home.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    const marker = '/* --- PROFESSIONAL MOBILE LAYOUT FOR HOME PAGE --- */';
    const index = css.indexOf(marker);
    
    if (index !== -1) {
        // Remove everything from the marker onwards
        css = css.substring(0, index).trimEnd() + '\n';
        fs.writeFileSync(cssFile, css);
        console.log('Reverted Home.css media queries');
    } else {
        console.log('Marker not found in Home.css');
    }
}
