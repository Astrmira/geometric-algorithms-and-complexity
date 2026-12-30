const fs=require('fs'),crypto=require('crypto'),p=require('path');
const d=p.join(__dirname,'expected-parts');const data=Buffer.concat(fs.readdirSync(d).sort().map(n=>fs.readFileSync(p.join(d,n))));
if(data.length!==89690||crypto.createHash('sha256').update(data).digest('hex')!=='8b1929dc541a02744583a03dc2ebcf6fade643eba4ae1fa478673610b6344420')throw Error('expected integrity');fs.writeFileSync(p.join(__dirname,'expected.json'),data);
