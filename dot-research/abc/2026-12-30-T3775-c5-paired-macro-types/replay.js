
'use strict';
const fs=require('fs'),read=n=>fs.readFileSync(n,'utf8'),json=n=>JSON.parse(read(n)),E=json('list.json').flatMap(json),expected=json('expected.json'),ep=json('endpoint-negative.json');
let res=new Function('E','ep',read('paths.js')+'\nconst assert=(q,m)=>{if(!q)throw Error(m)};\n'+read('classify.js')+'\nconst U=universalTable();return {path:{hist:U.hist,stats:U.stats,check:U.check,brute:U.brute,bruteUniversal:U.bruteUniversal},catalog:classifyFacetBank(E,U,ep)};')(E,ep);
function same(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error('mismatch: '+JSON.stringify({a,b}));}
same(res.path,expected.path);same(res.catalog,expected.catalog);
if(typeof process!=='undefined'&&process.argv&&process.argv[2]){
 const name=process.argv[2],bytes=fs.readFileSync(name),meta=json('source.json'),hash=require('crypto').createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 same(hash,meta.blobSHA1);const A=String(bytes).split(/\r?\n/).filter(s=>s.trim());same(A.length,meta.records);
 res.cofactor=new Function('A','expected','text',read('physical-base.js')+'\n'+read('det.js')+'\n'+read('cofactor.js'))(A,E,()=>{});same(res.cofactor,expected.cofactor);
}
console.log(JSON.stringify(res));