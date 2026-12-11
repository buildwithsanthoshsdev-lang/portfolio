const fs = require('fs');

const cssFile = 'src/styles/global.css';
if (fs.existsSync(cssFile)) {
    const cssToAdd = `
/* Hide the Available For Work badge in the sidebar */
.sidebar-status-badge {
    display: none !important;
}
`;
    fs.appendFileSync(cssFile, "\n" + cssToAdd);
    console.log('Appended CSS to hide the status badge');
}
