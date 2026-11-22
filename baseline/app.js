import {rooms} from './rooms.js';
import {filterRooms,checkRoom} from './service.js';
import {parseTime} from './validator.js';
const $ = id => document.getElementById(id);
const roomSelect=$('room'), result=$('result');
function clock(n){return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;}
function clearResult(){result.textContent='Ready to check.';result.dataset.state='ready';}
function updateBookings(){const room=rooms.find(r=>r.id===roomSelect.value);const list=$('bookings');list.replaceChildren();if(room)for(const [a,b] of room.bookings){const li=document.createElement('li');li.textContent=`${clock(a)}–${clock(b)}`;list.append(li);}clearResult();}
function showRooms(){const n=Number($('attendees').value),equipment=[...document.querySelectorAll('[name="equipment"]:checked')].map(e=>e.value);const matching=filterRooms(n,equipment);const list=$('room-list');list.replaceChildren();if(!matching.length){list.textContent='No matching rooms.';}else for(const room of matching){const button=document.createElement('button');button.type='button';button.textContent=`${room.name} · ${room.capacity} seats${room.blocked?' · Blocked':''}`;button.addEventListener('click',()=>{roomSelect.value=room.id;updateBookings();});list.append(button);}}
for(const room of rooms){const opt=document.createElement('option');opt.value=room.id;opt.textContent=room.name;roomSelect.append(opt);}
$('filter-form').addEventListener('submit',e=>{e.preventDefault();showRooms();});
roomSelect.addEventListener('change',updateBookings);
$('availability-form').addEventListener('input',clearResult);
$('availability-form').addEventListener('submit',e=>{e.preventDefault();const start=parseTime($('start').value),end=parseTime($('end').value);const answer=start===null||end===null?{available:false,message:'Use valid HH:MM times.'}:checkRoom(roomSelect.value,start,end);result.textContent=answer.message;result.dataset.state=answer.available?'available':'unavailable';});
showRooms();updateBookings();
