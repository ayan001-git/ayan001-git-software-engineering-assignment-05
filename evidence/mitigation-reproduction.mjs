import {parseTime,validateRequest} from '../baseline/validator.js';
try { console.log('M01 baseline parseTime(null):',parseTime(null)); }catch(e){console.log('M01 baseline exception:',e.name,e.message);}
console.log('M02 baseline result:',JSON.stringify(validateRequest(600,630,540,false,[[600,660],['invalid',720]])));
