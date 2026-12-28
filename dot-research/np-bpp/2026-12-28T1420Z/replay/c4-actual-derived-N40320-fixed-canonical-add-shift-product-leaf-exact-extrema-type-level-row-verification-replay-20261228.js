'use strict';
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function frac(n,d=1n){if(!d)throw Error('zero divisor');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
function add(M,k,c){const v=(M.get(k)||0n)+c;if(v)M.set(k,v);else M.delete(k)}
function build(j){
 const H=[...new Set(j.types.map(x=>x[0]))].map(BigInt).filter(v=>v!==0n).sort((a,b)=>a<b?-1:a>b?1:0);
 const lead=v=>v.toString(2).length-1,piv=new Map,B=[];
 function red(v){let c=0n;while(v){const z=piv.get(lead(v));if(!z)break;v^=z[0];c^=z[1]}return[v,c]}
 for(const h of H){const [r,c]=red(h);if(r){piv.set(lead(r),[r,c^(1n<<BigInt(B.length))]);B.push(h)}}
 const P=new Map;let C=0n,N=0;
 for(const [H,o,m]of j.types){N+=m;const h=BigInt(H),w=BigInt(m);if(!h){C+=2n*BigInt(o)*w;continue}C+=w;const [r,v]=red(h);if(r)throw Error('basis');add(P,v,(o?1n:-1n)*w)}
 add(P,0n,C);return{P,d:B.length,N,basis:B,coordinate:h=>red(h)};
}
function census(j,rows){
 const {P,d,N,basis,coordinate}=build(j),bs=basis.map((_,i)=>1n<<BigInt(i)),shift=BigInt(d),all=bs.reduce((a,b)=>a|b,0n);
 const inds=k=>{const a=[];for(let i=0;i<d;i++)if(k&bs[i])a.push(i);return a};
 const vars=P=>inds([...P.keys()].reduce((a,b)=>a|b,0n));
 function comps(V,pred){const unseen=new Set(V),C=[];while(unseen.size){const i=unseen.values().next().value,L=[i];unseen.delete(i);for(let t=0;t<L.length;t++)for(const j of unseen)if(pred(L[t],j)){unseen.delete(j);L.push(j)}C.push(L.sort((a,b)=>a-b))}return C}
 const mask=C=>C.reduce((v,i)=>v|bs[i],0n),der=(P,i)=>{const R=new Map;for(const[v,c]of P)if(v&bs[i])R.set(v^bs[i],c);return R};
 function mul(P,Q){const R=new Map;for(const[a,x]of P)for(const[b,y]of Q)add(R,(a^b)|((a&b)<<shift),x*y);return R}
 function sub(P,Q){const R=new Map(P);for(const[k,c]of Q)add(R,k,-c);return R}
 function sc(P,c){return new Map([...P].map(([k,v])=>[k,c*v]).filter(([k,v])=>v!==0n))}
 function eq(P,Q){return P.size===Q.size&&[...P].every(([k,v])=>Q.get(k)===v)}
 const optStats={leafWords:0,leafCalls:0,productExtremaChecks:0};
 function parity(x){let a=0;for(;x;x&=x-1n)a^=1;return a}
 function evalP(P,x){let s=0n;for(const[v,c]of P)s+=parity(v&x)?-c:c;return s}
 function better(a,b,min){return !b||(min?(a.v<b.v):(a.v>b.v))||a.v===b.v&&a.x<b.x}
 function leafOpt(P,V){optStats.leafCalls++;let lo=null,hi=null;if(V.length>11)throw Error('unexpected large approved leaf');for(let k=0;k<2**V.length;k++){let x=0n;for(let i=0;i<V.length;i++)if(k>>i&1)x|=bs[V[i]];const c={v:evalP(P,x),x};if(better(c,lo,true))lo=c;if(better(c,hi,false))hi=c;optStats.leafWords++}return{lo,hi}}
 const stats={sum:0,prod:0,leaves:[],productRejectedByComplement:0,productCandidates:0,productCrossPairs:0,productFailedNoShift:0,events:[]};
 function visit(P){
  const V=vars(P),active=mask(V);if(V.length<=1){stats.leaves.push({P,V});return leafOpt(P,V)}
  const adj=new Map(V.map(i=>[i,0n]));for(const k of P.keys())for(const i of inds(k))adj.set(i,adj.get(i)|(k^bs[i]));
  const A=comps(V,(i,j)=>Boolean(adj.get(i)&bs[j]));
  if(A.length>1){stats.sum++;stats.events.push({kind:'add',d:V.length,terms:P.size,childSizes:A.map(C=>C.length)});const lo={v:P.get(0n)||0n,x:0n},hi={...lo};for(const C of A){const m=mask(C),Q=new Map([...P].filter(([k])=>k!==0n&&(k&m)===k));const z=visit(Q);lo.v+=z.lo.v;hi.v+=z.hi.v;lo.x|=z.lo.x;hi.x|=z.hi.x}if(evalP(P,lo.x)!==lo.v||evalP(P,hi.x)!==hi.v)throw Error('additive witness');return{lo,hi}}
  const C=comps(V,(i,j)=>!(adj.get(i)&bs[j]));
  if(C.length===1){stats.productRejectedByComplement++;stats.leaves.push({P,V});return leafOpt(P,V)}
  const D=new Map(V.map(i=>[i,der(P,i)])),dat=[],cand=new Map;
  for(let i=0;i<C.length;i++)for(let k=i+1;k<C.length;k++)for(const u of C[i])for(const v of C[k]){
   const ij=der(D.get(u),v);if(!ij.size)throw Error('noncooccurrence');
   const X=sub(mul(P,ij),mul(D.get(u),D.get(v)));dat.push([i,k,X,ij]);stats.productCrossPairs++;
   const [a,b]=ij.entries().next().value,[p,q]=frac(X.get(a)||0n,b);
   if(eq(sc(X,q),sc(ij,p)))cand.set(p+'/'+q,[p,q])
  }
  stats.productCandidates+=cand.size;let chosen=null;
  for(const [a,b]of cand.values()){const coAdj=Array.from({length:C.length},()=>new Set);
   for(const[i,k,X,ij]of dat)if(!eq(sc(X,b),sc(ij,a))){coAdj[i].add(k);coAdj[k].add(i)}
   const z=comps(C.map((_,i)=>i),(i,k)=>coAdj[i].has(k));if(z.length>1){if(chosen)throw Error('shift not unique');chosen={a,b,parts:z.map(L=>L.flatMap(i=>C[i]).sort((a,b)=>a-b))}}
  }
  if(!chosen){stats.productFailedNoShift++;stats.leaves.push({P,V});return leafOpt(P,V)}
  stats.prod++;
  const children=[];for(const G of chosen.parts){const m=mask(G),h=[...P.keys()].find(v=>(v&~m)!==0n);if(h===undefined)throw Error('slice');const o=h&~m,F=new Map;for(const[v,c]of P)if((v&~m)===o)F.set(v&m,c);let g=0n;for(const c of F.values())g=gcd(g,c);children.push(new Map([...F].map(([v,c])=>[v,c/g])))}
  let R=new Map([[0n,1n]]);for(const F of children){const next=new Map;for(const[k,c]of R)for(const[v,a]of F){if(k&v)throw Error('disjoint factors');add(next,k|v,c*a)}R=next}
  const k=[...R.keys()].find(v=>v!==0n),[p,q]=frac(P.get(k),R.get(k)),a=chosen.a,b=chosen.b;stats.events.push({kind:'shiftProduct',d:V.length,terms:P.size,shift:a+'/'+b,multiplier:p+'/'+q,childSizes:chosen.parts.map(C=>C.length),childTermCounts:children.map(F=>F.size)}); // exact rational verify:
  const shifted=sub(sc(P,b),new Map(a?[[0n,a]]:[]));if(!eq(sc(shifted,q),sc(R,p*b)))throw Error('factor identity');
  let lo={v:1n,x:0n},hi={...lo};for(const F of children){const z=visit(F),N=[];for(const u of [lo,hi])for(const w of [z.lo,z.hi]){N.push({v:u.v*w.v,x:u.x|w.x});optStats.productExtremaChecks++}lo=N.reduce((a,b)=>better(b,a,true)?b:a);hi=N.reduce((a,b)=>better(b,a,false)?b:a)}
  const extrema=[lo,hi].map(z=>{const v=a*q+p*b*z.v,den=b*q;if(v%den)throw Error('noninteger product');return{v:v/den,x:z.x}});lo=extrema.reduce((a,b)=>better(b,a,true)?b:a);hi=extrema.reduce((a,b)=>better(b,a,false)?b:a);if(evalP(P,lo.x)!==lo.v||evalP(P,hi.x)!==hi.v)throw Error('product witness');return{lo,hi};
 }
 const ans=visit(P);
 function log2(n){if(n===0n)return-Infinity;const k=n.toString(2).length-1;let t=k>50?Number(n>>BigInt(k-50))/2**50:Number(n)/2**k;return k+Math.log2(t)}
 function matrix(P,S,V,skipZero){
  const s=mask(S),u=mask(V)^s,rows=new Set,cols=new Map;
  for(const[k,c]of P){const r=k&s,q=k&u;if(skipZero&&!q)continue;rows.add(r);if(!cols.has(q))cols.set(q,new Map);cols.get(q).set(r,c)}
  const R=[...rows].sort((a,b)=>a<b?-1:a>b?1:0),C=[...cols].map(([q,M])=>{let B=0n,g=0n;for(const c of M.values()){B+=abs(c);g=gcd(g,c)}return{q,M,w:B/g+1n}}).sort((a,b)=>a.w<b.w?-1:a.w>b.w?1:a.q<b.q?-1:a.q>b.q?1:0);
  const piv=new Map;let K=1n,r=0;for(const col of C){let v=R.map(z=>col.M.get(z)||0n);
    for(let i=0;i<v.length;i++){if(!v[i])continue;if(!piv.has(i)){piv.set(i,v);K*=col.w;r++;break}
      const w=piv.get(i),a=v[i],b=w[i];v=v.map((x,j)=>b*x-a*w[j]);let d=0n;for(const x of v)d=gcd(d,x);if(d>1n)v=v.map(x=>x/d)}
  }
  return {r,lg:log2(K),K:K.toString()};
 }
 function leafStats(P,V){
  let ncuts=0,maxFull={r:0,lg:0,K:'1'},maxOpt={r:0,lg:0,K:'1'},maxRF=0,maxRO=0;
  const histF=new Map,histO=new Map;function walk(S){ncuts++;const z=matrix(P,S,V,false),w=matrix(P,S,V,true);
   maxRF=Math.max(maxRF,z.r);maxRO=Math.max(maxRO,w.r);if(z.lg>maxFull.lg)maxFull=z;if(w.lg>maxOpt.lg)maxOpt=w;
   histF.set(z.r,(histF.get(z.r)||0)+1);histO.set(w.r,(histO.get(w.r)||0)+1);
   if(S.length>1){const k=Math.floor(S.length/2);walk(S.slice(0,k));walk(S.slice(k))}
  }
  walk(V);return{d:V.length,terms:P.size,ncuts,maxRF,maxRO,maxFull,maxOpt,histF:[...histF].sort((a,b)=>a[0]-b[0]),histO:[...histO].sort((a,b)=>a[0]-b[0])}
 }
 const leaves=stats.leaves.map(({P,V})=>leafStats(P,V)).sort((a,b)=>b.d-a.d||b.terms-a.terms);
 const result={N,d,objectiveTerms:P.size,active:vars(P).length,algebra:{sum:stats.sum,prod:stats.prod,productRejectedByComplement:stats.productRejectedByComplement,productCandidates:stats.productCandidates,productCrossPairs:stats.productCrossPairs,productFailedNoShift:stats.productFailedNoShift,leafCount:leaves.length,events:stats.events},leafSizes:leaves.reduce((a,l)=>(a[l.d]=(a[l.d]||0)+1,a),{}),maxRF:Math.max(...leaves.map(x=>x.maxRF)),maxRO:Math.max(...leaves.map(x=>x.maxRO)),maxFullLog2:Math.max(...leaves.map(x=>x.maxFull.lg)),maxOptLog2:Math.max(...leaves.map(x=>x.maxOpt.lg)),totalCuts:leaves.reduce((a,x)=>a+x.ncuts,0),leaves};
 function originalPhase(x){const piv=new Map;const lead=v=>v.toString(2).length-1;
  for(let i=0;i<basis.length;i++){let v=basis[i],a=Number(x>>BigInt(i)&1n);while(v){const k=lead(v),z=piv.get(k);if(!z){piv.set(k,[v,a]);break}v^=z[0];a^=z[1]}if(!v&&a)throw Error('phase solve')}
  let h=0n;for(const k of [...piv.keys()].sort((a,b)=>a-b)){const [v,a]=piv.get(k);if(a^parity(v&h))h|=1n<<BigInt(k)}for(let i=0;i<basis.length;i++)if(parity(h&basis[i])!==Number(x>>BigInt(i)&1n))throw Error('phase basis');return h;
 }
 function witness(z){const h=originalPhase(z.x);let W=0;const types=[];for(const [H,o,m]of j.types){const v=BigInt(H),[r,u]=coordinate(v);if(r)throw Error('normal basis');const bit=o^parity(h&v);if(bit!==(o^parity(z.x&u)))throw Error('phase consistency');W+=m*bit;types.push([H,o,m,bit])}if(2n*BigInt(W)!==z.v||evalP(P,z.x)!==z.v)throw Error('physical type weight');return{P2:z.v.toString(),W,basisPhase:'0x'+z.x.toString(16),originalPhase:'0x'+h.toString(16),types}}
 result.optimization={stats:optStats,min:witness(ans.lo),max:witness(ans.hi)};
 if(rows){const chk={N:0,typeRows:rows.row_types.length,normalChecks:0,physicalIncidences:0,minCounts:[0,0,0,0],maxCounts:[0,0,0,0]},counts=Array(j.types.length).fill(0);
  for(const [tr,m]of rows.row_types){if(tr.length!==3)throw Error('row arity');let h=0n,o=0,c0=0,c1=0;for(const i of tr){const [H,b,w]=j.types[i];h^=BigInt(H);o^=b;counts[i]+=m;c0+=result.optimization.min.types[i][3];c1+=result.optimization.max.types[i][3]}if(h!==0n||o!==1)throw Error('row parity');chk.normalChecks++;chk.N+=m;chk.physicalIncidences+=3*m;chk.minCounts[c0]+=m;chk.maxCounts[c1]+=m}
  for(let i=0;i<counts.length;i++)if(counts[i]!==3*j.types[i][2])throw Error('degree incidence');if(chk.N!==N)throw Error('row total');for(const [a,cs]of [[result.optimization.min,chk.minCounts],[result.optimization.max,chk.maxCounts]]){if(cs[0]||cs[2]||cs[1]+cs[3]!==N||3*a.W!==N+2*cs[3])throw Error('odd weight identity')}
  result.rowVerification=chk;
 }return result;
}
if(typeof module!=='undefined')module.exports={census};
if(typeof require!=='undefined'&&require.main===module){const fs=require('node:fs');console.log(JSON.stringify(census(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),JSON.parse(fs.readFileSync(process.argv[3],'utf8'))),null,2));}
