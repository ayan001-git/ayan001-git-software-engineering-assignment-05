import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('build',{recursive:true});
for(const file of ['index.html','app.js','validator.js','rooms.js','service.js','styles.css','favicon.svg'])await copyFile(file,`build/${file}`);
console.log('Build completed: 7 static assets');
