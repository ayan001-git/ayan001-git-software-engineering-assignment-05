// Generated export of the visual rule-block workflow; editable in the browser builder.
export default {name:'Smart Campus Visual Rule Workflow',kind:'declarative-rule-flow',schemaVersion:1,sampleData:'../shared/rooms.js',stages:[
{id:'input',title:'Input contract',type:'validate',config:{minAttendees:1,maxAttendees:100,earliestStartMinute:540,maxDurationMinute:120,endOfDayMinute:1440}},
{id:'capacity',title:'Capacity gate',type:'capacity',config:{}},
{id:'equipment',title:'All-required-equipment gate',type:'equipment',config:{}},
{id:'access',title:'Blocked-room gate',type:'unblocked',config:{}},
{id:'schedule',title:'No-overlap gate',type:'noOverlap',config:{}},
{id:'output',title:'Matching room list',type:'output',config:{}}
]};
