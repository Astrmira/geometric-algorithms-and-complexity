// Fixed arithmetic control for rank-spreading radius/permutation rounding. No raw stock.
const pos=[0,1,3,5,7,8], normal=[1,2,3,4,8,12], n=pos.length, r=3;
const fs=[
 {w:3, comps:[[0,1,2]]},
 {w:5, comps:[[2,3]]},
 {w:7, comps:[[0,1],[4,5]]},
 {w:2, comps:[[3,4,5]]}
];
const d=(u,v)=>Math.abs(pos[u]-pos[v]); // units 1/8
const check=(x,msg)=>{if(!x)throw Error(msg)};
function rank(ids){let piv=[];for(const i of ids){let x=normal[i];for(const p of piv)x=Math.min(x,x^p);
 if(x){piv.push(x);piv.sort((a,b)=>b-a)}}return piv.length}
const vertices=Array.from({length:n},(_,i)=>i), L=60, H=147;
let spreads=[];
for(const u of vertices){
 let ex=0;
 for(let mask=0;mask<(1<<n);mask++){
  let I=vertices.filter(i=>mask>>i&1);
  if(rank(I)==I.length)ex=Math.max(ex,I.reduce((s,i)=>s+8-d(u,i),0));
 }
 let I=[];for(const i of vertices.slice().sort((a,b)=>d(u,a)-d(u,b)||a-b))
  if(rank(I.concat(i))>I.length)I.push(i);
 let gr=I.reduce((s,i)=>s+8-d(u,i),0);
 check(ex===gr&&ex<=8*r,"rank spread/greedy mismatch");spreads.push(ex);
}
const diam=S=>Math.max(...S.flatMap(u=>S.map(v=>d(u,v))));
let lp8=fs.reduce((s,f)=>s+f.w*Math.max(...f.comps.map(diam)),0);
let wgx8=fs.reduce((s,f)=>s+f.w*f.comps.length*Math.max(...f.comps.map(diam)),0);
let cuts=[...new Set([2,4,...vertices.flatMap(u=>vertices.map(v=>d(u,v))).filter(x=>x>2&&x<4)])].sort((a,b)=>a-b);
function allPerm(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>allPerm(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
const perms=allPerm(vertices);
function info(R16){return fs.flatMap((f,fi)=>f.comps.map(S=>{
 let A=vertices.filter(u=>S.some(v=>2*d(u,v)<=R16));
 let B=A.filter(u=>S.some(v=>2*d(u,v)>R16));
 return {fi,w:f.w,S,A,B};
}))}
function conditional(info,prefix){let ans=0;
 for(const z of info){let first=prefix.find(i=>z.A.includes(i));
  ans+=first===undefined?z.w*L*z.B.length/z.A.length:z.w*L*(z.B.includes(first)?1:0)}
 check(Number.isInteger(ans),"scaled expectation noninteger");return ans;
}
function actual(info,p,R16){
 let own=vertices.map(v=>p.find(u=>2*d(u,v)<=R16));
 let split=new Set(), sur=0, maxrank=0;
 for(const u of vertices)maxrank=Math.max(maxrank,rank(vertices.filter(v=>own[v]===u)));
 check(maxrank<=2*r,"cluster rank cap");
 for(const z of info){let sp=new Set(z.S.map(v=>own[v])).size>1;
 let fst=p.find(u=>z.A.includes(u)), earliest=z.B.includes(fst);
 check(sp===earliest,"split/earliest mismatch");if(sp){sur+=z.w;split.add(z.fi)}}
 let pay=[...split].reduce((s,i)=>s+fs[i].w,0);check(pay<=sur,"owner union overcharge");
 return {sur,pay,maxrank,own};
}
let rec=[], weighted=0;
for(let j=0;j+1<cuts.length;j++){
 const R16=cuts[j]+cuts[j+1], inf=info(R16), E=conditional(inf,[]); let sum=0;
 for(const p of perms)sum+=actual(inf,p,R16).sur;
 check(sum*L===E*perms.length,"exact expectation mismatch");
 weighted+=(cuts[j+1]-cuts[j])*E;rec.push({R16,E,inf});
}
check(weighted<=H*wgx8,"integrated bound");
rec.sort((a,b)=>a.E-b.E||a.R16-b.R16);let best=rec[0], prefix=[];
while(prefix.length<n){
 const prev=conditional(best.inf,prefix);
 let rem=vertices.filter(v=>!prefix.includes(v));
 let vals=rem.map(v=>({v,c:conditional(best.inf,prefix.concat(v))}));
 check(vals.reduce((s,x)=>s+x.c,0)===prev*rem.length,"conditional average");
 vals.sort((a,b)=>a.c-b.c||a.v-b.v);prefix.push(vals[0].v);
}
let fin=actual(best.inf,prefix,best.R16);
check(fin.sur*L<=best.E,"conditional derandomization");
console.log(JSON.stringify({pass:true,spreads,lp8,wgx8,cuts,permutations:perms.length,
 intervalChecks:rec.length*perms.length,weightedExpectationNumerator:weighted,
 boundNumerator:H*wgx8,radius16:best.R16,initialExpectation60:best.E,prefix,fin}));
