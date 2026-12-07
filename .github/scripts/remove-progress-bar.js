// Removes the progress bar (<rect class="u u...">) that snk draws under the grid.
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const dir = path.resolve(__dirname, '../../dist');
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.svg'))) {
  const full = path.join(dir, file);
  const dom = new JSDOM(fs.readFileSync(full, 'utf8'), { contentType: 'image/svg+xml' });
  const rects = dom.window.document.querySelectorAll('rect[class^="u u"]');
  rects.forEach(r => r.remove());
  fs.writeFileSync(full, dom.serialize(), 'utf8');
  console.log(`${file}: removed ${rects.length} progress-bar rects`);
}
