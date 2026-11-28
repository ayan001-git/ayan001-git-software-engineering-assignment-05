export const cases = [
 {id:'T01',title:'normal / one available',query:{attendees:5,required:['Display'],start:'11:00',end:'12:00'},expected:['A']},
 {id:'T02',title:'inclusive capacity and endpoint',query:{attendees:6,required:['Wi-Fi'],start:'11:00',end:'12:00'},expected:['A']},
 {id:'T03',title:'all-required equipment',query:{attendees:8,required:['Projector','Whiteboard'],start:'12:00',end:'13:00'},expected:['B']},
 {id:'T04',title:'overlapping bookings',query:{attendees:4,required:['Wi-Fi'],start:'10:30',end:'11:30'},expected:['C']},
 {id:'T05',title:'blocked room excluded',query:{attendees:15,required:[],start:'13:00',end:'14:00'},expected:[]},
 {id:'T06',title:'max duration exactly 120',query:{attendees:4,required:['Display'],start:'13:00',end:'15:00'},expected:['A','C']},
 {id:'T07',title:'invalid time',query:{attendees:5,required:[],start:'09:00',end:'10:00'},error:'time'},
 {id:'T08',title:'invalid attendee type',query:{attendees:3.5,required:[],start:'12:00',end:'13:00'},error:'attendees'},
 {id:'T09',title:'unknown equipment',query:{attendees:5,required:['Laser'],start:'12:00',end:'13:00'},error:'equipment'},
 {id:'T10',title:'repeated request',query:{attendees:5,required:[],start:'12:00',end:'13:00'},expected:['A','B']},
 {id:'T11',title:'crosses 24:00',query:{attendees:1,required:[],start:'23:00',end:'24:01'},error:'time'},
 {id:'T12',title:'time 120 plus one',query:{attendees:1,required:[],start:'12:00',end:'14:01'},error:'time'},
 {id:'T13',title:'null request',query:null,error:'request'},
 {id:'T14',title:'malicious-looking string / safe rejection',query:{attendees:5,required:['<img src=x onerror=alert(1)>'],start:'12:00',end:'13:00'},error:'equipment'}
];