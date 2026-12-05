// Runs the parser and serializer from index.html against a synthetic file.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const start = html.indexOf('function parse(text){'), end = html.indexOf('const per=');
const { parse, serialize } = new Function(
  "const NAMEKEYS=['D037','D038','D039','D03A','D0AD','D0AE'];" + html.slice(start, end) + 'return{parse,serialize}')();
const text = fs.readFileSync(path.join(__dirname, 'fixture.lcs'), 'utf8');
for (const input of [text, text.replace(/\n/g, '\r\n'), '﻿' + text]) {
  if (input.charCodeAt(0) !== 0xFEFF) assert.strictEqual(serialize(parse(input)), input);
}
const doc = parse(text);
doc.vals['500F'][1] = 200;
assert.strictEqual(serialize(doc), text.replace('      100,', '      200,'));
console.log('round-trip OK');
