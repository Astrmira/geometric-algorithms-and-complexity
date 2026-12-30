
const fs=require('fs'),read=n=>fs.readFileSync(n,'utf8'),json=n=>JSON.parse(read(n));const fn=new Function(read('physical.js')+read('projection.js')+'\nreturn projectedBallCatalog;')();
for(let f of json('expected-list.json').slice(0,2)){let r=json(f);for(let k of [2,3]){let a=fn(r.raw,k,true);if(JSON.stringify(a.triples)!==JSON.stringify(r['b'+k]))throw Error('projected full catalogue mismatch');console.log(JSON.stringify({g:r.n,k,powers:a.powers,negative:a.negative.length}));}}
