import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('./data.js',import.meta.url),'utf8');
const context={window:{}};
vm.runInNewContext(source,context);
const bank=context.window.QUESTION_BANK;
assert.equal(bank.length,107);
assert.equal(new Set(bank.map(q=>q.id)).size,107);
assert.equal(new Set(bank.flatMap(q=>q.companies)).size,14);
assert.ok(bank.every(q=>q.question.trim() && q.answer.trim() && q.keywords.length));
const html=await readFile(new URL('./index.html',import.meta.url),'utf8');
for(const file of ['app.js','data.js','style.css']) {assert.ok(html.includes(file));await readFile(new URL(file,import.meta.url));}
console.log('Verified: 107 unique questions, 14 interview sections and all required static assets.');
