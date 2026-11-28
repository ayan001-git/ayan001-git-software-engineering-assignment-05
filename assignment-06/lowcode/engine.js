import {rooms,equipment} from '../shared/rooms.js';import flow from './flow.js';
const allowedTypes=new Set(['validate','capacity','equipment','unblocked','noOverlap','output']);
const validKeys=new Set(['minAttendees','maxAttendees','earliestStartMinute','maxDurationMinute','endOfDayMinute']);
function parseClock(value){if(typeof value!=='string'||!/^\d{1,2}:\d{2}$/.test(value))return null;const [h,m]=value.split(':').map(Number);return h<=24&&m<60&&(h<24||m===0)?h*60+m:null;}
export function checkFlow(f){
 if(!f||typeof f!=='object'||!Array.isArray(f.stages)||f.stages.length!==6)return false;
 const expected=['validate','capacity','equipment','unblocked','noOverlap','output'];
 if(!f.stages.every((s,i)=>s&&s.type===expected[i]&&allowedTypes.has(s.type)))return false;
 const p=f.stages[0].config;
 return p&&[...validKeys].every(k=>Number.isInteger(p[k]))&&p.minAttendees>=1&&p.maxAttendees<=100&&p.minAttendees<=p.maxAttendees&&p.earliestStartMinute>=540&&p.earliestStartMinute<1440&&p.maxDurationMinute>=1&&p.maxDurationMinute<=120&&p.endOfDayMinute>=p.earliestStartMinute+1&&p.endOfDayMinute<=1440;
}
export function runFlow(query,customFlow=flow){
 if(!checkFlow(customFlow))return {ok:false,error:'Invalid visual flow configuration',rooms:[]};
 if(!query||typeof query!=='object'||Array.isArray(query))return {ok:false,error:'Invalid request object',rooms:[]};
 const p=customFlow.stages[0].config;
 if(!Number.isInteger(query.attendees)||query.attendees<p.minAttendees||query.attendees>p.maxAttendees)return {ok:false,error:'Attendees must be an integer from 1 to 100',rooms:[]};
 if(!Array.isArray(query.required)||query.required.some(x=>typeof x!=='string'||!equipment.includes(x)))return {ok:false,error:'Choose equipment from the supported list',rooms:[]};
 const a=parseClock(query.start),b=parseClock(query.end);
 if(a===null||b===null||a<=p.earliestStartMinute||a>=b||b>p.endOfDayMinute||b-a>p.maxDurationMinute)return {ok:false,error:'Choose HH:MM times after 09:00, within one day, lasting at most 120 minutes',rooms:[]};
 let candidates=rooms.slice();
 for(const step of customFlow.stages.slice(1)){
  switch(step.type){
   case 'capacity': candidates=candidates.filter(r=>r.capacity>=query.attendees);break;
   case 'equipment': candidates=candidates.filter(r=>query.required.every(x=>r.equipment.includes(x)));break;
   case 'unblocked': candidates=candidates.filter(r=>r.blocked===false);break;
   case 'noOverlap': candidates=candidates.filter(r=>r.bookings.every(pair=>b<=pair[0]||a>=pair[1]));break;
   case 'output': return {ok:true,rooms:candidates.map(r=>({id:r.id,name:r.name}))};
   default: return {ok:false,error:'Invalid visual flow configuration',rooms:[]};
  }
 }
 return {ok:false,error:'Invalid visual flow configuration',rooms:[]};
}
