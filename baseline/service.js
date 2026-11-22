import { rooms, NOW } from './rooms.js';
import { validateRequest } from './validator.js';
export function filterRooms(attendees, required = []) {
  return rooms.filter(room => room.capacity >= attendees && required.every(item => room.equipment.includes(item)));
}
export function checkRoom(id,start,end) {
  const room = rooms.find(room => room.id === id);
  if (!room) return {available:false,code:'room',message:'Unknown room.'};
  return validateRequest(start,end,NOW,room.blocked,room.bookings);
}
