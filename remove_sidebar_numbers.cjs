const fs = require('fs');

const cssFile = 'src/styles/global.css';
if (fs.existsSync(cssFile)) {
    const cssToAdd = `
/* Hide cluttering elements from the mobile sidebar for a cleaner look */
.menu-num {
    display: none !important;
}
.sidebar-section {
    display: none !important;
}
`;
    fs.appendFileSync(cssFile, "\n" + cssToAdd);
    console.log('Appended CSS to hide menu numbers and section headers');
}
