const fs = require('fs');

const cssFile = 'src/styles/Certificate.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    css = css.replace(/height:\s*450px/g, 'height: 600px');
    css = css.replace(/height:\s*380px/g, 'height: 500px');
    css = css.replace(/min-height:\s*380px/g, 'min-height: 500px');
    fs.writeFileSync(cssFile, css);
    console.log('Reverted Certificate.css height');
}

const jsxFile = 'src/pages/Certificate.jsx';
if (fs.existsSync(jsxFile)) {
    let jsx = fs.readFileSync(jsxFile, 'utf8');
    jsx = jsx.replace(/paddingTop:\s*'30px'/g, "paddingTop: '60px'");
    jsx = jsx.replace(/marginBottom:\s*'40px'/g, "marginBottom: '80px'");
    jsx = jsx.replace(/marginTop:\s*'20px'/g, "marginTop: '40px'");
    
    fs.writeFileSync(jsxFile, jsx);
    console.log('Reverted Certificate.jsx height');
}
