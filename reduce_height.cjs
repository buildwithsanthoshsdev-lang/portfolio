const fs = require('fs');

const cssFile = 'src/styles/Certificate.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    css = css.replace(/height:\s*600px/g, 'height: 450px');
    css = css.replace(/height:\s*500px/g, 'height: 380px');
    css = css.replace(/min-height:\s*500px/g, 'min-height: 380px');
    fs.writeFileSync(cssFile, css);
    console.log('Updated Certificate.css');
}

const jsxFile = 'src/pages/Certificate.jsx';
if (fs.existsSync(jsxFile)) {
    let jsx = fs.readFileSync(jsxFile, 'utf8');
    jsx = jsx.replace(/paddingTop:\s*'60px'/g, "paddingTop: '30px'");
    jsx = jsx.replace(/marginBottom:\s*'80px'/g, "marginBottom: '40px'");
    jsx = jsx.replace(/marginTop:\s*'40px'/g, "marginTop: '20px'");

    fs.writeFileSync(jsxFile, jsx);
    console.log('Updated Certificate.jsx');
}
