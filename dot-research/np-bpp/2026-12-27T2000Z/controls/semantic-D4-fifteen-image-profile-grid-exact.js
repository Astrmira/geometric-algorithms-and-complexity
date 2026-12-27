'use strict';
// Actual local quadratic image profile q=(a, dot+ac, x1y2, x2y1), semantic grid control.
const map=Array.from({length:16},()=>[]);for(let z=0;z<64;z++){const a=z&1,c=(z>>1)&1,x=(z>>2)&3,y=(z>>4)&3,b=((x&1)&(y&1))^((x>>1)&(y>>1))^(a&c),d=(x&1)&(y>>1),e=(x>>1)&(y&1);map[a|(b<<1)|(d<<2)|(e<<3)].push(z)}
const missing=map.flatMap((a,i)=>a.length?[]:[i]);if(missing.length!==1||missing[0]!==14)throw Error("wrong image");
const t=3,m=t*t,id=(p,q)=>((p+t)%t)*t+((q+t)%t),E=[];for(let p=0;p<t;p++)for(let q=0;q<t;q++){const u=id(p,q);E.push([u,id(p+1,q)],[u,id(p,q+1)])}const inc=Array.from({length:m},()=>[]);E.forEach(([u,v],e)=>{inc[u].push(e);inc[v].push(e)});if(inc.some(a=>a.length!==4))throw Error("degree");
let good=0,hist=Array(m+1).fill(0),witness=null;for(let z=0;z<1<<E.length;z++){const p=inc.map(a=>a.reduce((s,e,i)=>s|(((z>>e)&1)<<i),0)),b=p.filter(a=>a===missing[0]).length;hist[b]++;if(!b){good++;if(!witness)witness={edgeBits:z,profiles:p,localPreimages:p.map(a=>map[a][0])}}}
const o={localDomainWords:64,localImageSize:15,missingProfile:missing[0],localImageMultiplicity:map.map(L=>L.length),gridVertices:m,edgeProfileDimension:E.length,allGlobalProfiles:1<<E.length,goodProfiles:good,defectHistogram:hist,witness,localBadProbability:"1/16",LLLx:"1/5",allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
