const fs=require('fs');
if(!['4','5'].includes(process.argv[2]))throw Error('layout must be 4 or 5');
eval(fs.readFileSync(__dirname+'/site'+process.argv[2]+'.cjs','utf8')+'\n'+fs.readFileSync(process.argv[3],'utf8'));
