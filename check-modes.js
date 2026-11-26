const fs = require('fs');
const files = ['asml-diagram.html','lam-diagram.html','kla-diagram.html','tel-diagram.html'];
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  // Find switchTech function
  const switchIdx = c.indexOf('function switchTech');
  if (switchIdx === -1) { console.log(f + ': NO switchTech function!'); return; }
  // Find case statements
  const caseMatches = c.match(/case '([^']+)'/g) || c.match(/case "([^"]+)"/g) || [];
  // Find DOMContentLoaded init
  const domIdx = c.indexOf('DOMContentLoaded');
  const domSnippet = domIdx > -1 ? c.slice(domIdx, domIdx+200) : 'NOT FOUND';
  // Find URLSearchParams
  const urlParams = c.includes('URLSearchParams') || c.includes('searchParams') || c.includes('?mode');
  console.log('=== ' + f + ' ===');
  console.log('switchTech found at:', switchIdx);
  console.log('case statements:', caseMatches.join(', '));
  console.log('URLSearchParams/mode:', urlParams);
  console.log('DOMContentLoaded snippet:', domSnippet.substring(0,150));
  console.log('');
});
