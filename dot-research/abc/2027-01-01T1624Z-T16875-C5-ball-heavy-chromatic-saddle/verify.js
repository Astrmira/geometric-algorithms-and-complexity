"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const root=process.argv[2]||".",get=n=>JSON.parse(fs.readFileSync(path.join(root,n),"utf8")),hash=x=>crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");
const rationalControl=function rationalControl(raw,deltaExp=20){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{s=String(s);if(s.includes("/")){let a=s.split("/");return rat(a[0],a[1])}let [m,e]=s.toLowerCase().split("e");e=Number(e||0);let sign=m[0]==="-"?-1n:1n;if(m[0]==="-"||m[0]==="+")m=m.slice(1);let parts=m.split("."),n=BigInt(parts.join("")||"0")*sign,d=10n**BigInt((parts[1]||"").length);if(e>0)n*=10n**BigInt(e);else d*=10n**BigInt(-e);return rat(n,d)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),two=rat(2),four=rat(4);
 const planar=raw.points.map(p=>p.map(parse)),d=rat(1,10n**BigInt(deltaExp)),d2=sq(d),stock=planar.map(([x,y])=>[mul(d,x),mul(d,y),div(mul(d2,sub(sq(x),sq(y))),two)]),ball=[],margins={planar:null,physical:null};
 let planarChecks=0,physicalChecks=0;
 const abs=a=>a[0]<0n?neg(a):a,min=(a,b)=>!a||a[0]*b[1]>b[0]*a[1]?b:a;
 for(let edge of raw.edges){let a=parse(edge.a),b=parse(edge.b),cx=parse(edge.c[0]),cy=parse(edge.c[1]),K=parse(edge.K),l=div(two,add(a,b)),A=mul(l,a),B=mul(l,b),KK=mul(l,K),t=div(sub(B,A),two),C0=sub(add(mul(A,sq(cx)),mul(B,sq(cy))),KK),center=[mul(d,mul(A,cx)),mul(d,mul(B,cy)),t],R2=add(sq(t),mul(d2,sub(add(sq(mul(A,cx)),sq(mul(B,cy))),C0)));
  if(R2[0]<=0n)throw Error("negative radius");
  for(let i=0;i<planar.length;i++){let [x,y]=planar[i],q=sub(add(mul(a,sq(sub(x,cx))),mul(b,sq(sub(y,cy)))),K);if(!q[0]||((q[0]<0n)!==edge.labels.includes(i)))throw Error("planar strict "+edge.kind+" "+i);margins.planar=min(margins.planar,abs(q));planarChecks++;
   let z=sub(sum(stock[i].map((v,j)=>sq(sub(v,center[j])))),R2),F=mul(l,q),check=add(mul(d2,F),div(mul(sq(d2),sq(sub(sq(x),sq(y)))),four));
   if(sub(z,check)[0]!==0n)throw Error("exact identity");if(!z[0]||((z[0]<0n)!==edge.labels.includes(i)))throw Error("sphere strict "+edge.kind+" "+i);margins.physical=min(margins.physical,abs(z));physicalChecks++;
  }
  ball.push({labels:edge.labels,center:center.map(str),radiusSquared:str(R2)});
 }
 return{planarChecks,physicalChecks,stock:stock.map(p=>p.map(str)),balls:ball,margins:Object.fromEntries(Object.entries(margins).map(([k,v])=>[k,str(v)])),deltaExp};
};
function forestCheck(raw,m,k){
 const S=raw.stage,B=raw.stageBlocks,P=raw.paths,edges=raw.edges;let stageOf=new Map();for(let i=0;i<S.length;i++)for(let v of S[i].ids){if(stageOf.has(v))throw Error("stage overlap");stageOf.set(v,i)}if(stageOf.size!==raw.points.length||S[0].lev!==0||S[0].ids.length!==m**k)throw Error("roots");
 let expectedBlocks=[];for(let s of S){if(s.ids.length!==m**(k-s.lev))throw Error("stage size");for(let j=0;j<s.ids.length;j+=m)expectedBlocks.push(s.ids.slice(j,j+m))}
 if(JSON.stringify(B)!==JSON.stringify(expectedBlocks))throw Error("blocks");
 let childStages=new Map();for(let i=1;i<S.length;i++){let s=S[i],par=s.ids.map(v=>P[v].at(-2)),pstage=stageOf.get(par[0]);if(par.some(v=>stageOf.get(v)!==pstage)||S[pstage].lev!==s.lev-1)throw Error("parent stage");if(!par.every((v,j)=>S[pstage].ids.slice(j*m,(j+1)*m).includes(v)))throw Error("block choice");let key=pstage+":"+par.join(",");if(childStages.has(key))throw Error("duplicate child");childStages.set(key,i);for(let j=0;j<s.ids.length;j++)if(JSON.stringify(P[s.ids[j]].slice(0,-1))!==JSON.stringify(P[par[j]]))throw Error("path parent")}
 for(let i=0;i<S.length;i++){let s=S[i];if(s.lev===k-1)continue;let r=s.ids.length/m,choices=[];function gen(j,a){if(j===r){choices.push(a);return}for(let h=0;h<m;h++)gen(j+1,[...a,s.ids[j*m+h]])}gen(0,[]);for(let a of choices)if(!childStages.has(i+":"+a.join(",")))throw Error("missing child")}
 const got=new Set(edges.filter(e=>e.kind==="path").map(e=>e.labels.slice().sort((a,b)=>a-b).join(",")));for(let s of S.filter(x=>x.lev===k-1))for(let i of s.ids){let q=P[i].slice().sort((a,b)=>a-b).join(",");if(!got.delete(q))throw Error("missing path")}if(got.size)throw Error("extra path");
 const be=new Set(edges.filter(e=>e.kind==="block").map(e=>e.labels.slice().sort((a,b)=>a-b).join(",")));for(let b of B)for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){let q=[b[i],b[j]].sort((a,b)=>a-b).join(",");if(!be.delete(q))throw Error("missing template pair")}if(be.size)throw Error("extra block");
 return{stages:S.length,blocks:B.length,childStages:childStages.size};
}
const idx=get("controls-index.json");for(let e of idx){let raw;if(e.name==="main90")raw=get("main90-planar.json");else raw={...get("depth200-planar-meta.json"),edges:[...get("depth200-ellipses-0.json"),...get("depth200-ellipses-1.json")]};const s=forestCheck(raw,e.name==="main90"?3:2,e.name==="main90"?2:3),r=rationalControl(raw,e.deltaExp);if(r.stock.length!==e.n||r.balls.length!==e.edgeCount||r.planarChecks!==e.planarChecks||r.physicalChecks!==e.physicalChecks||hash(r)!==e.resultHash||JSON.stringify(r.margins)!==JSON.stringify(e.margins))throw Error("result");const p=e.points.flatMap(get),b=e.balls.flatMap(get);if(JSON.stringify(p)!==JSON.stringify(r.stock)||JSON.stringify(b)!==JSON.stringify(r.balls))throw Error("raw physical mismatch");console.log("PASS",e.name,e.n,e.edgeCount,s,e.planarChecks,e.physicalChecks,e.resultHash)}
