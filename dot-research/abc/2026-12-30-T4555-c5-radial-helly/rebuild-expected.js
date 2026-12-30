const fs=require('fs'),crypto=require('crypto'),path=require('path');
const dir=path.join(__dirname,'expected-parts');
const data=Buffer.concat(fs.readdirSync(dir).sort().map(n=>fs.readFileSync(path.join(dir,n))));
if(data.length!==315958||crypto.createHash('sha256').update(data).digest('hex')!=='2de6474c518fc5ddb80e66387731fdc87d71609a081ebe49dbd5551de9d337b0')throw Error('expected.json integrity');
fs.writeFileSync(path.join(__dirname,'expected.json'),data);
console.log('expected.json SHA256 verified');
