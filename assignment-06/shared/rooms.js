export const rooms = Object.freeze([
  Object.freeze({id:'A',name:'Study Room A',capacity:6,equipment:Object.freeze(['Wi-Fi','Whiteboard','Display']),blocked:false,bookings:Object.freeze([[600,660]])}),
  Object.freeze({id:'B',name:'Collaboration Room B',capacity:12,equipment:Object.freeze(['Wi-Fi','Projector','Whiteboard']),blocked:false,bookings:Object.freeze([[660,720],[840,900]])}),
  Object.freeze({id:'C',name:'Quiet Room C',capacity:4,equipment:Object.freeze(['Wi-Fi','Display']),blocked:false,bookings:Object.freeze([[720,780]])}),
  Object.freeze({id:'D',name:'Seminar Room D',capacity:20,equipment:Object.freeze(['Wi-Fi','Projector','Whiteboard','Video conference']),blocked:true,bookings:Object.freeze([[600,780]])})
]);
export const equipment = Object.freeze(['Wi-Fi','Projector','Whiteboard','Display','Video conference']);
export const now = 540;
