import test from 'node:test';import assert from 'node:assert/strict';import {parseTime,validateRequest} from '../validator.js';
test('M01 parser fails closed on non-string input',()=>{for(const value of [null,undefined,42,{},[]])assert.equal(parseTime(value),null);});
test('M02 invalid later booking cannot be concealed by earlier overlap',()=>{const answer=validateRequest(600,630,540,false,[[600,660],['invalid',720]]);assert.equal(answer.code,'data');});
test('M02 all valid bookings retain half-open overlap behavior',()=>{assert.equal(validateRequest(660,720,540,false,[[600,660]]).available,true);assert.equal(validateRequest(659,720,540,false,[[600,660]]).code,'overlap');});
