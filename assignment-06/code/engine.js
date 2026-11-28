import {rooms,equipment,now} from '../shared/rooms.js';
export function parseClock(value){
  if(typeof value!=='string'||!/^\d{1,2}:\d{2}$/.test(value))return null;
  const [hour,minute]=value.split(':').map(Number);
  if(hour>24||minute>59||(hour===24&&minute!==0))return null;
  return hour*60+minute;
}
export function validate(query){
  if(!query||typeof query!=='object'||Array.isArray(query))return {ok:false,error:'Invalid request object'};
  const {attendees,required,start,end}=query;
  if(!Number.isInteger(attendees)||attendees<1||attendees>100)return {ok:false,error:'Attendees must be an integer from 1 to 100'};
  if(!Array.isArray(required)||required.some(x=>typeof x!=='string'||!equipment.includes(x)))return {ok:false,error:'Choose equipment from the supported list'};
  const begin=parseClock(start),finish=parseClock(end);
  if(begin===null||finish===null||begin<=now||begin>=finish||finish>1440||finish-begin>120)return {ok:false,error:'Choose HH:MM times after 09:00, within one day, lasting at most 120 minutes'};
  return {ok:true,begin,finish};
}
export function recommend(query){
  const v=validate(query);if(!v.ok)return {ok:false,error:v.error,rooms:[]};
  const found=rooms.filter(room=>!room.blocked&&room.capacity>=query.attendees&&query.required.every(item=>room.equipment.includes(item))&&room.bookings.every(([a,b])=>v.finish<=a||v.begin>=b));
  return {ok:true,rooms:found.map(room=>({id:room.id,name:room.name}))};
}
