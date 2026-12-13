const fs=require('fs'),src=fs.readFileSync(process.argv[2],'utf8');
// First independently run every source endpoint check, then reuse its exact same coordinates.
eval(src+'\n'+fs.readFileSync(__dirname+'/all-fast.cjs','utf8'));
