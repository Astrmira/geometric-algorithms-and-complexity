const fs=require('fs');
const s=fs.readFileSync(__dirname+'/site.cjs','utf8');
eval(s+'\n'+fs.readFileSync(process.argv[2],'utf8'));
