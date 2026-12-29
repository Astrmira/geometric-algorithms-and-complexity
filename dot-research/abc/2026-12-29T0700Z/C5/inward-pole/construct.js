
const P=[[-6,3],[-1,-2],[-1,-4],[-2,-6],[3,1],[-1,4],[-5,-5],[-3,-3],[0,-6]].map(p=>p.map(BigInt));
const norm=p=>p.reduce((s,x)=>s+x*x,0n), dot=(p,q)=>p.reduce((s,x,j)=>s+x*q[j],0n);
const abs=x=>x<0n?-x:x, max=a=>a.reduce((s,x)=>s>x?s:x);
function construct(){
const pairs={}, triples={};
let tested=0;
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){
 const I=[i,j,k], [o,u,v]=I.map(h=>P[h]);
 const a=u[0]-o[0],b=u[1]-o[1],c=v[0]-o[0],d=v[1]-o[1],det=a*d-b*c;
 if(!det)continue;
 const D=abs(det), sign=det/D;
 const interp=([x,y,z])=>{let A=sign*((y-x)*d-b*(z-x)), B=sign*(a*(z-x)-c*(y-x));return [A,B,D*x-A*o[0]-B*o[1]]};
 const eq=interp(I.map(h=>norm(P[h]))), raw=P.map(p=>dot(eq,[...p,1n])-D*norm(p));
 if(raw.filter(x=>x===0n).length!==3)continue;
 tested++;
 for(let bits=0;bits<8;bits++){
 const corr=interp(I.map((_,h)=>bits&(1<<h)?1n:-1n)), K=1n+max(P.map(p=>abs(dot(corr,[...p,1n]))));
 const score=eq.map((x,h)=>K*x+corr[h]);score.push(K*D);
 const mask=P.reduce((m,p,h)=>{let s=dot(score,[...p,1n,-norm(p)]);if(!s)throw Error("tie");return m|(s>0n?1<<h:0)},0);
 const size=mask.toString(2).replaceAll("0","").length, target=size===2?pairs:size===3?triples:null;
 if(target && !(mask in target))target[mask]=score.map(String);
 }
}
const all=[...Object.values(pairs),...Object.values(triples)].map(s=>s.map(BigInt));
const M=2n+max(all.map(([a,b,c,d])=>abs(c+d)));
const C={P:P.map(p=>p.map(Number)),pairs,triples,M:String(M),safe4:[0,1,3,4],radon:[
{t:[0,1,3],I:[0,1,3,4,6],w:["5200","720","14000","-4960","-14960"]},
{t:[0,1,4],I:[0,1,2,4,5],w:["3072","4928","-5520","3840","-6320"]},
{t:[0,3,4],I:[0,1,3,6,8],w:["784","-624","9360","-4560","-4960"]},
{t:[1,3,4],I:[0,1,2,3,4],w:["-1072","9472","-14960","6320","240"]}]};
return C;
}
if(typeof process!=="undefined"&&typeof require!=="undefined"&&require.main===module) console.log(JSON.stringify(construct(),null,2));