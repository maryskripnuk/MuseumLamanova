import fs from 'node:fs';
import vm from 'node:vm';

const source=fs.readFileSync('public/events.js','utf8');const end=source.indexOf('const main =');if(end<0)throw new Error('Program data not found');const ctx={result:null};vm.runInNewContext(source.slice(0,end)+'\nresult=program;',ctx);fs.writeFileSync('data/events.json',JSON.stringify(ctx.result,null,2),'utf8');console.log(`Экспортировано событий: ${ctx.result.length}`);
