const fs = require('fs');
const leftPad = require('left-pad');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', '<!doctype html><html><body>' + leftPad('42', 5, '0') + '</body></html>');
