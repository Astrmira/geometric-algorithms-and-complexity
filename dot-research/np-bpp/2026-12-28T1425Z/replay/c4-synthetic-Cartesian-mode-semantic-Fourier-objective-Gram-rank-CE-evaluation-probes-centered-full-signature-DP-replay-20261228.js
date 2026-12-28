'use strict';
// Pure Cartesian menu / exact Gram semantic rank and probe acquisition checks.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function parity(v){let p=0;for(;v;v&=v-1)p^=1;return p}
const chi=(v,x)=>parity(v&x)?-1n:1n;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function mul(A,B){return A.map(r=>B[0].map((_,i)=>r.reduce((s,x,j)=>s+x*B[j][i],0n)))}
function transpose(A){return A[0].map((_,i)=>A.map(r=>r[i]))}
function primitive(a){let g=0n;for(const x of a)g=gcd(g,x);return g>1n?a.map(x=>x/g):a}
function basis(cols){const p=new Map;
 function red(v){for(const [i,w]of [...p].sort((a,b)=>a[0]-b[0])){const a=v[i],b=w[i];v=v.map((x,j)=>b*x-a*w[j])}return v}
 for(let v of cols){v=primitive(red(v));const i=v.findIndex(x=>x!==0n);if(i>=0)p.set(i,v)}
 return{rank:p.size,red}
}
function rank(M){return basis(transpose(M)).rank}
function tuples(ids,menus){let A=[Array(menus.length).fill(0)];for(const i of ids)A=A.flatMap(x=>menus[i].map(v=>{const a=x.slice();a[i]=v;return a}));return A}
function fvals(terms,ids,x){return terms.map(t=>ids.reduce((s,i)=>s*chi(t.v[i],x[i]),1n))}
function gram(terms,ids,menus,fixed,center){
 const B=terms.map(t=>terms.map(u=>ids.reduce((s,i)=>s*(fixed.has(i)?chi(t.v[i]^u.v[i],fixed.get(i)):menus[i].reduce((z,x)=>z+chi(t.v[i]^u.v[i],x),0n)),1n)));
 if(!center)return B;
 const mu=terms.map(t=>ids.reduce((s,i)=>s*(fixed.has(i)?chi(t.v[i],fixed.get(i)):menus[i].reduce((z,x)=>z+chi(t.v[i],x),0n)),1n));
 const n=ids.reduce((a,i)=>a*BigInt(fixed.has(i)?1:menus[i].length),1n);
 return B.map((r,i)=>r.map((x,j)=>x-mu[i]*center[j]-center[i]*mu[j]+n*center[i]*center[j]))
}
function makeProbes(terms,menus,S,U,centered){
 const m=terms.length,C=terms.map((t,i)=>terms.map((_,j)=>i===j?t.c:0n)),A=gram(terms,S,menus,new Map,null);
 const b0=Array(menus.length).fill(0);for(const i of U)b0[i]=menus[i][0];
 const g0=centered?fvals(terms,U,b0):null;
 const B=gram(terms,U,menus,new Map,g0),AC=mul(A,C),D=mul(AC,B),r=rank(D);
 const selected=[],probes=[],Dcols=transpose(D);
 function feature(b){const z=fvals(terms,U,b);return g0?z.map((v,i)=>v-g0[i]):z}
 while(selected.length<r){const P=basis(selected),u=Dcols.map(v=>P.red(v)).find(v=>v.some(x=>x!==0n));if(!u)throw Error('no separator');
  const k=u.findIndex(x=>x!==0n),ell=Array.from({length:m},(_,i)=>P.red(Array.from({length:m},(_,j)=>i===j?1n:0n))[k]);
  const d=transpose(AC).map(v=>dot(ell,v));const square=M=>d.reduce((s,c,i)=>s+c*dot(M[i],d),0n);
  if(square(B)<=0n)throw Error('zero separator');
  const fixed=new Map(),b=b0.slice();for(const i of U){let ok=false;for(const x of menus[i]){fixed.set(i,x);if(square(gram(terms,U,menus,fixed,g0))>0n){b[i]=x;ok=true;break}}if(!ok)throw Error('CE')}
  const f=feature(b);if(dot(d,f)===0n)throw Error('failed probe');const v=AC.map(row=>dot(row,f));if(P.red(v).every(x=>!x))throw Error('dependent probe');selected.push(v);probes.push(b);
 }
 // Independent direct exponential matrix for these pure small tests only.
 const F=tuples(S,menus),G=tuples(U,menus),direct=F.map(a=>G.map(b=>dot(fvals(terms,S,a),terms.map((t,i)=>t.c*feature(b)[i]))));
 if(rank(direct)!==r)throw Error('Gram rank mismatch');
 return{r,probes,b0,direct}
}
function value(terms,x){return terms.reduce((s,t)=>s+t.c*t.v.reduce((p,v,i)=>p*chi(v,x[i]),1n),0n)}
function dp(terms,menus,centered,minimize,stats){
 const all=menus.map((_,i)=>i),merge=(a,b,S)=>a.map((x,i)=>S.includes(i)?x:b[i]);
 function visit(S){const U=all.filter(i=>!S.includes(i)),p=makeProbes(terms,menus,S,U,centered),M=new Map;
  stats.cuts++;stats.maxRank=Math.max(stats.maxRank,p.r);stats.probes+=p.probes.length;
  function put(x,count){const base=value(terms,merge(x,p.b0,S)),sig=p.probes.map(b=>value(terms,merge(x,b,S))-(centered?base:0n)).join('/'),z=M.get(sig);
   if(z){if(centered){if(minimize?base<z.base:base>z.base)M.set(sig,{x,base,count})}
    else {for(const b of tuples(U,menus))if(value(terms,merge(x,b,S))!==value(terms,merge(z.x,b,S)))throw Error('full signature');z.count+=count}}
   else M.set(sig,{x,base,count});
  }
  if(S.length===1)for(const x of tuples(S,menus))put(x,1n);else{const n=Math.floor(S.length/2),L=visit(S.slice(0,n)),R=visit(S.slice(n));for(const a of L.values())for(const b of R.values())put(merge(a.x,b.x,S.slice(0,n)),a.count*b.count)}
  stats.states+=M.size;return M
 }
 const M=visit(all),vals=[...M.values()].map(z=>value(terms,z.x));return{lo:vals.reduce((a,b)=>a<b?a:b),hi:vals.reduce((a,b)=>a>b?a:b),count:[...M.values()].reduce((s,z)=>s+z.count,0n)}
}
function run(){
 const menus=[[0,1,2],[0,1,2,3],[1,2],[0,1,3]],all=[0,1,2,3],A=tuples(all,menus);
 let cases=0,wordChecks=0;const stats={cuts:0,maxRank:0,probes:0,states:0};
 for(let k=0;k<16;k++){const bank=new Map;for(let t=0;t<18;t++){const v=all.map(i=>((t*(i+2)+k*(i+1)+(t>>i))%4)),c=BigInt((t*3+k*2)%7-3),key=v.join(',');if(c)bank.set(key,(bank.get(key)||0n)+c)}
  const terms=[...bank].filter(([v,c])=>c).map(([v,c])=>({v:v.split(',').map(Number),c}));if(!terms.length)continue;
  const vals=A.map(x=>value(terms,x)),lo=vals.reduce((a,b)=>a<b?a:b),hi=vals.reduce((a,b)=>a>b?a:b);
  const f=dp(terms,menus,false,true,stats),m=dp(terms,menus,true,true,stats),x=dp(terms,menus,true,false,stats);
  if(f.lo!==lo||f.hi!==hi||m.lo!==lo||x.hi!==hi||f.count!==BigInt(A.length))throw Error('DP result');cases++;wordChecks+=A.length
 }
 return{cases,wordChecks,...stats}
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
