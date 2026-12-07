// Run with Node.js from the repository root: node test.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const elements = new Map();
const nodes = [];
const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, {append: node => nodes.push(node)});
    return elements.get(id);
  },
  createElement() {
    const node = {setAttribute() {}};
    node.classList = {add(name) {node.className += ' '+name;}};
    return node;
  }
};
const html = fs.readFileSync('index.html', 'utf8');
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0], {document});
const get = id => elements.get(id);
const board = () => nodes.map(n => n.textContent).join('');
const starts = new Set();
assert.equal(nodes.length, 25);
for (let level = 1; level <= 1024; level++) {
  assert.equal(get('level').value, level);
  const initial = board();
  assert.ok(initial.includes('✦'));
  starts.add(initial);
  nodes[0].onclick();
  get('undo').onclick();
  assert.equal(board(), initial);
  nodes[4].onclick();
  get('reset').onclick();
  assert.equal(board(), initial);
  for (let step = 0; step < 11 && board().includes('✦'); step++) {
    get('hint').onclick();
    nodes.find(node => node.className.includes('hint')).onclick();
  }
  assert.equal(board(), '·'.repeat(25));
  get('next').onclick();
}
assert.equal(starts.size, 1024);
assert.equal(get('level').value, 1);
console.log('All 1024 levels passed');
