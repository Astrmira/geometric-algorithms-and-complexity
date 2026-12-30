const fs=require('fs'),crypto=require('crypto'),p=require('path');
const d=p.join(__dirname,'expected-parts');const data=Buffer.concat(fs.readdirSync(d).sort().map(n=>fs.readFileSync(p.join(d,n))));
if(data.length!==41951||crypto.createHash('sha256').update(data).digest('hex')!=='bffa40298851fbe128a3d78ad017bae2d9de2c5f3e7ebd7f95eff2796ca76a0c')throw Error('expected integrity');fs.writeFileSync(p.join(__dirname,'expected.json'),data);
