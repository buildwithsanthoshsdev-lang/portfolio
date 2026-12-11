const fs = require('fs');
let data = fs.readFileSync('src/pages/Home.jsx', 'utf8');
data = data.replace(/fontFamily:\s*(['"`]).*?\1/g, 'fontFamily: "\'Poppins\', sans-serif"');
fs.writeFileSync('src/pages/Home.jsx', data);
