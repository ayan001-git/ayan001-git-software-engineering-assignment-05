import test from 'node:test';import assert from 'node:assert/strict';import {cases} from './common-cases.mjs';import {recommend} from '../code/engine.js';import {runFlow,checkFlow} from '../lowcode/engine.js';import flow from '../lowcode/flow.js';
const engines=[['code',recommend],['visual',runFlow]];
for(const [name,fn] of engines)for(const c of cases)test(`${name} ${c.id} ${c.title}`,()=>{
 const r=fn(c.query);if(c.error){assert.equal(r.ok,false);assert.ok(typeof r.error==='string');}else{assert.equal(r.ok,true);assert.deepEqual(r.rooms.map(x=>x.id),c.expected);}
});
test('low-code flow structure locked to the shared acceptance contract',()=>{assert.equal(checkFlow(flow),true);const tampered=structuredClone(flow);tampered.stages[0].config.maxDurationMinute=9999;assert.equal(checkFlow(tampered),false);});
test('both implementations stable on repeated calls',()=>{for(const [_,fn] of engines){const q=cases[9].query;assert.deepEqual(fn(q),fn(q));}});
test('baseline review issue R01 reproduced',async()=>{const {parseClock}=await import('../review_baseline/unsafe-input.js');assert.throws(()=>parseClock(null),TypeError);});
test('baseline review issue R02 reproduced',async()=>{const {validateRequired}=await import('../review_baseline/unsafe-input.js');assert.equal(validateRequired(['Laser']),true);});
test('visual builder accepts stricter safe policy and changes output',()=>{const changed=structuredClone(flow);changed.stages[0].config.maxDurationMinute=60;assert.equal(checkFlow(changed),true);const q={attendees:4,required:[],start:'12:00',end:'13:30'};assert.equal(runFlow(q).ok,true);assert.equal(runFlow(q,changed).ok,false);});
