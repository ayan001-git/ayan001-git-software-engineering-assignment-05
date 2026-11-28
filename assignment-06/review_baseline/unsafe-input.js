export function parseClock(value){const [hour,minute]=value.split(':').map(Number);return hour*60+minute;}
export function validateRequired(required){return Array.isArray(required) && required.every(x=>typeof x==='string');}
