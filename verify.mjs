import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { rounds, scene } from './game/src/scene.js';

const root = new URL('./game/', import.meta.url);
const expected = {
  sun: [280,77], hanging: [116,171], fruit: [407,255], butterfly: [265,273],
  can: [325,431], pot: [94,426], floor: [264,540], label: [196,365],
};
assert.equal(rounds.length,3);
for (const [index,round] of rounds.entries()) {
  assert.equal(round.differences.length,8);
  assert.equal(new Set(round.differences.map(d=>d.id)).size,8);
  const original=scene(index,false,'check'), study=scene(index,true,'check');
  assert.notEqual(original,study);
  for (const d of round.differences) {
    assert.deepEqual([d.x,d.y],expected[d.id]);
    const anchor=`<g data-difference="${d.id}" data-x="${d.x}" data-y="${d.y}" transform="translate(${d.x} ${d.y})">`;
    for (const art of [original,study]) {
      assert.equal(art.split(anchor).length,2,`${d.id}: artwork is anchored at hit center`);
    }
    const fragment=art=>art.split(anchor)[1].split('<g data-difference=')[0].split('<rect x="9"')[0];
    assert.notEqual(fragment(original),fragment(study),`${d.id}: actual artwork differs`);
    assert(d.x-d.r>=0 && d.x+d.r<=560 && d.y-d.r>=0 && d.y+d.r<=600);
    for (const other of round.differences.filter(o=>o!==d)) {
      assert(Math.hypot(d.x-other.x,d.y-other.y)>d.r+other.r+12,'Hit regions do not overlap');
    }
  }
}
// Changed spout is the farthest variant detail from its object's center.
assert(rounds[0].differences.find(d=>d.id==='can').r+6 >= Math.hypot(54,27));
async function offline(directory) {
  for (const entry of await readdir(directory,{withFileTypes:true})) {
    const file=new URL(entry.name+(entry.isDirectory()?'/':''),directory);
    if (entry.isDirectory()) await offline(file);
    else assert(!/https?:\/\//i.test(await readFile(file,'utf8')),`${file}: external URL`);
  }
}
await offline(root);
console.log('PASS: 3 rounds × 8 unique, changed artwork regions; all hit centers match artwork transforms.');
console.log('PASS: hit bounds, non-overlap, watering-can spout coverage, zero HTTP(S) strings under game/.');
async function counts(directory='.') {
  for (const entry of await readdir(directory,{withFileTypes:true})) {
    if (entry.name==='.git') continue;
    const file=join(directory,entry.name);
    if(entry.isDirectory()) await counts(file);
    else {
      const content=await readFile(file,'utf8');
      console.log(`${file}: ${content ? content.split('\n').length-(content.endsWith('\n')?1:0) : 0} lines`);
    }
  }
}
await counts();
