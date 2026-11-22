export const NOW = 540;
export const rooms = Object.freeze([
  Object.freeze({id:'A',name:'Study Room A',capacity:6,equipment:Object.freeze(['Wi-Fi','Whiteboard','Display']),blocked:false,bookings:Object.freeze([Object.freeze([600,660])])}),
  Object.freeze({id:'B',name:'Collaboration Room B',capacity:12,equipment:Object.freeze(['Wi-Fi','Projector','Whiteboard']),blocked:false,bookings:Object.freeze([Object.freeze([660,720]),Object.freeze([840,900])])}),
  Object.freeze({id:'C',name:'Quiet Room C',capacity:4,equipment:Object.freeze(['Wi-Fi','Display']),blocked:false,bookings:Object.freeze([Object.freeze([720,780])])}),
  Object.freeze({id:'D',name:'Seminar Room D',capacity:20,equipment:Object.freeze(['Wi-Fi','Projector','Whiteboard','Video conference']),blocked:true,bookings:Object.freeze([Object.freeze([600,780])])})
]);
