"use strict";
function ck(q,msg){if(!q)throw Error(msg)}
const D=(n,e=0)=>[BigInt(n),e],z=D(0),one=D(1),two=D(2),k16=D(16),p2=e=>D(1,e),neg=a=>D(-a[0],a[1]),abs=a=>a[0]<0n?neg(a):a;
function add(a,b){if(!a[0])return b;if(!b[0])return a;let e=Math.min(a[1],b[1]);return D((a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e)}
const sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>D(a[0]*b[0],a[1]+b[1]),sq=a=>mul(a,a),cmp=(a,b)=>sub(a,b)[0],sg=a=>a[0]<0n?-1:a[0]>0n?1:0,sum=a=>a.reduce(add,z),scale=(a,e)=>D(a[0],a[1]+e);
const qexp=e=>p2(-12*e);
let checks={truePower:0,strictQueries:0,skipTies:0,compPairs:0,exceptions:0,farSigns:0,farPieces:0,rankCover:0,uncertainSigns:0,ratioOrder:0,privatePairs:0,privateSwitches:0,allHitCover:0,localHits:0,localBinCover:0,localThreshold:0};
function canonical(v){let [n,e]=v;if(!n)return '0';while(!(n&1n)){n>>=1n;e++}return n+':'+e}
function logfloor(v){ck(v[0]>0n,'positive log');return v[0].toString(2).length-1+v[1]}
function ratioFloor(a,b){let k=logfloor(a)-logfloor(b);if(cmp(a,mul(p2(k),b))<0n)k--;return k}
const power=(x,k)=>k===0?one:k===1?x:sq(x);
const ybin=t=>Math.floor(logfloor(t)/8);
function ratioBin(p,a,b){return Math.floor(ratioFloor(power(p.x,a),power(p.t,b))/4)}
function buildStock(name,coords){let xs=[...new Set(coords.map(p=>p[0]))].sort((a,b)=>b-a),tsMap=new Map(coords.map(p=>[canonical(p[1]),p[1]])),ts=[...tsMap.values()].sort((a,b)=>cmp(a,b)<0n?-1:1);for(let i=1;i<xs.length;i++)ck(xs[i-1]-xs[i]>=1,'axial lacunarity');
 let tRanks=new Map(ts.map((v,i)=>[canonical(v),i])),P=coords.map(([ex,t],i)=>({i,ex,x:qexp(ex),t,ix:xs.indexOf(ex),it:tRanks.get(canonical(t)),yb:ybin(t)})),bins=new Map();
 for(let a of [1,2])for(let b of [1,2])for(let p of P){let j=ratioBin(p,a,b),key=a+':'+b+':'+j;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(p)}
 for(let arr of bins.values()){arr.sort((a,b)=>a.ix-b.ix||a.it-b.it||a.i-b.i);for(let i=1;i<arr.length;i++){let u=arr[i-1],v=arr[i];ck((u.ix===v.ix&&u.it<=v.it)||(u.ix<v.ix&&u.it<v.it),'ordered ratio bin');checks.ratioOrder++}}
 return {name,P,xs,ts,bins};
}
function termsX(x,u){return [[1,mul(neg(two),mul(u,x))],[2,sq(x)]].filter(t=>t[1][0])}
function termsT(t,A,B,C){return [[0,A],[1,mul(B,t)],[2,mul(C,sq(t))]].filter(v=>v[1][0])}
function gder(t,A,B,C){return sum([B,mul(two,mul(sub(C,A),t)),neg(mul(B,sq(t)))])}
function axis(vals,terms,der,vertex,local=false){
 let arr=[],counts=new Map(),current=-1,last=null,components=[],raw=vals.map(v=>terms(v)),flagBins=new Set(),compFlags=[];
 for(let idx=0;idx<vals.length;idx++){let v=vals[idx],T=raw[idx],ex=false;
  for(let a=0;a<T.length;a++)for(let b=a+1;b<T.length;b++){let [p,q]=[abs(T[a][1]),abs(T[b][1])];if(cmp(mul(k16,p),q)>=0n&&cmp(mul(k16,q),p)>=0n){ex=true;let key=T[a][0]+':'+T[b][0];if(!counts.has(key))counts.set(key,new Set());counts.get(key).add(local?ybin(v):idx);if(local)flagBins.add(ybin(v))}}
  compFlags.push(ex)
 }
 for(let count of counts.values()){ck(count.size<=(local?3:1),'comparability band occupancy');checks.compPairs++}
 for(let idx=0;idx<vals.length;idx++){
  let v=vals[idx],T=raw[idx],isLocal=local&&flagBins.has(ybin(v)),d=sg(der(v)),vs=vertex?vertex(v):1,ex=compFlags[idx]||isLocal||d===0||vs===0;
  if(ex){arr.push({ex:true,local:isLocal});last=null;continue}
  let dom=T.reduce((a,b)=>cmp(abs(b[1]),abs(a[1]))>0n?b:a);for(let a of T)if(a[0]!==dom[0])ck(cmp(abs(dom[1]),mul(k16,abs(a[1])))>0n,'strict dominance');
  let key=dom[0]+':'+d+':'+vs;if(key!==last){current++;components.push({lo:idx,hi:idx,k:dom[0],der:d});last=key}else components[current].hi=idx;
  arr.push({ex:false,comp:current,k:dom[0],dom:dom[1],der:d});
 }
 return {arr,components,flagBins}
}
function parts(lo,hi,n){let l=0,r=n-1;while(l<r){let m=Math.floor((l+r)/2);if(hi<=m)r=m;else if(lo>m)l=m+1;else return [{l,r:m,lo,hi:m},{l:m+1,r,lo:m+1,hi}]}
 return [{l,r,lo,hi}]}

function genQueries(T){
 let Q=[],seed=17;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
 for(let i=0;i<120;i++)Q.push([D(Number(rng()%9)-4,-1),D(Number(rng()%13)-6,-2),D(Number(rng()%15)-7,-2),D(Number(rng()%13)-6,-2)]);
 for(let e of T.ts){let t=e,t2=sq(t),t4=sq(t2);
  Q.push([z,t4,z,sub(neg(one),mul(D(3),t2))]); // x=t creates a narrow negative band
  Q.push([z,z,z,sub(neg(one),t2)]);
  Q.push([one,t4,z,sub(two,mul(D(3),t2))]); // x=t²
  Q.push([one,z,sub(two,t2),z]); // x=t
  Q.push([z,t2,neg(one),z]); // x²=t
 }
 for(let i=0;i<T.ts.length;i+=2)for(let j=i+1;j<T.ts.length;j+=3){let a=T.ts[i],b=T.ts[j];Q.push([z,mul(sq(a),sq(b)),z,sub(neg(one),mul(D(4),sq(b)))])}
 Q.push([z,z,z,z],[one,neg(one),z,neg(one)],[z,one,z,one]);return Q;
}
function run(T){
 let {P,xs,ts,bins}=T,pieceBuckets=new Map(),maxPieces=0,maxUncertain=0,maxAlt=0,valid=0,largestExp=Math.max(...xs),maxLocal=0;
 for(let [u,A,B,C] of genQueries(T)){
  let K=scale(add(A,C),-1),v=scale(sub(C,A),-2),w=scale(neg(B),-2),r2=sub(sum([one,sq(u),sq(v),sq(w)]),K);if(sg(r2)<=0)continue;
  let powers=P.map(p=>{let f= sub(sq(p.x),mul(two,mul(u,p.x))),gn=sum([A,mul(B,p.t),mul(C,sq(p.t))]),den=add(one,sq(p.t)),num=add(mul(f,den),gn);
   let literal=sub(sum([mul(sq(sub(p.x,u)),sq(den)),sq(sub(sub(one,sq(p.t)),mul(v,den))),sq(sub(mul(two,p.t),mul(w,den)))]),mul(r2,sq(den)));
   ck(cmp(literal,mul(num,den))===0n,'actual physical squared power identity');checks.truePower++;return num
  });
  if(powers.some(v=>!v[0])){checks.skipTies++;continue}
  let hit=new Set(P.filter(p=>sg(powers[p.i])<0).map(p=>p.i));if(!hit.size)continue;valid++;checks.strictQueries++;
  if(!B[0]&&cmp(A,C)===0n){ // g constant, true one-dimensional ball-generator-score control
   let runs=0,prev=false;for(let i=0;i<xs.length;i++){let h=P.some(p=>p.ix===i&&hit.has(p.i));if(h&&!prev)runs++;prev=h;for(let p of P)if(p.ix===i)ck(hit.has(p.i)===h,'constant angular slice');}ck(runs<=1,'quadratic x interval');checks.allHitCover+=hit.size;continue
  }
  let AX=axis(xs.map(qexp),x=>termsX(x,u),x=>mul(two,sub(x,u)),null),AT=axis(ts,t=>termsT(t,A,B,C),t=>gder(t,A,B,C),B[0]?t=>sg(mul(B,sub(mul(B,t),sub(C,A)))):null,true);
  let covered=new Set(),far=new Map(),unc=new Map(),excX=new Set(),excT=new Set(),uncB0=new Map(),localGroups=new Map();
  function recordExc(p,axis){if(axis==='x')excX.add(p.ix);else excT.add(p.it);if(hit.has(p.i))covered.add(p.i);checks.exceptions++}
  for(let p of P){let xx=AX.arr[p.ix],tt=AT.arr[p.it];if(xx.ex){recordExc(p,'x');continue}if(tt.ex){if(tt.local){if(!localGroups.has(p.yb))localGroups.set(p.yb,new Set());if(hit.has(p.i)){localGroups.get(p.yb).add(p.i);covered.add(p.i);checks.localHits++}}else recordExc(p,'t');continue}
   let a=xx.k,b=tt.k,fx=xx.dom,gt=tt.dom,signX=sg(fx),signT=sg(gt),mode=null,farHit=false;
   if(signX===signT){mode='all';farHit=signX<0;ck(hit.has(p.i)===farHit,'same sign');checks.farSigns++}
   else if(cmp(abs(fx),mul(k16,abs(gt)))>0n){mode='high';farHit=signX<0;ck(hit.has(p.i)===farHit,'dominant x sign');checks.farSigns++}
   else if(cmp(mul(k16,abs(fx)),abs(gt))<0n){mode='low';farHit=signT<0;ck(hit.has(p.i)===farHit,'dominant t sign');checks.farSigns++}
   if(mode){if(farHit){let key=xx.comp+':'+tt.comp+':'+mode;if(!far.has(key))far.set(key,{a,b,xx,tt,mode,ids:[]});far.get(key).ids.push(p.i);covered.add(p.i)}continue}
   checks.uncertainSigns++;
   if(!b){let k=a+':'+xx.k+':'+tt.k;if(!uncB0.has(k))uncB0.set(k,new Set());uncB0.get(k).add(p.ix);recordExc(p,'x');continue}
   let bin=ratioBin(p,a,b),group=a+':'+b+':'+bin+':'+tt.der,key=group+':'+xx.comp+':'+tt.comp;
   if(!unc.has(key))unc.set(key,{group,a,b,bin,xc:xx.comp,tc:tt.comp,marks:new Set(),original:hit,all:new Set()});
   let e=unc.get(key);e.all.add(p.i);if(hit.has(p.i)){e.marks.add(p.i);covered.add(p.i)}
  }
  for(let ss of uncB0.values())ck(ss.size<=1,'b=0 ratio band one x');
  let binsPer=new Map();for(let e of unc.values()){let key=e.xc+':'+e.tc+':'+e.a+':'+e.b;if(!binsPer.has(key))binsPer.set(key,new Set());binsPer.get(key).add(e.bin);if(e.marks.size){if(!pieceBuckets.has(e.group))pieceBuckets.set(e.group,[]);pieceBuckets.get(e.group).push(e)}}
  for(let v of binsPer.values())ck(v.size<=4,'constant uncertain ratio bins');maxUncertain=Math.max(maxUncertain,unc.size);
  for(let e of far.values()){
   let X=AX.components[e.xx.comp],Y=AT.components[e.tt.comp],px=parts(X.lo,X.hi,xs.length),pt=parts(Y.lo,Y.hi,ts.length),union=new Set();
   ck(px.length<=2&&pt.length<=2,'rank LCA split constant');let cf=e.a===1?mul(neg(two),u):one,cg=e.b===0?A:e.b===1?B:C;
   for(let ix of px)for(let it of pt){checks.farPieces++;ck(!(ix.lo>ix.l&&ix.hi<ix.r)&&!(it.lo>it.l&&it.hi<it.r),'one sided rank restrictions');for(let p of P){if(p.ix<ix.lo||p.ix>ix.hi||p.it<it.lo||p.it>it.hi)continue;
     let v=mul(abs(cf),power(p.x,e.a)),w=mul(abs(cg),power(p.t,e.b)),ok=e.mode==='all'||(e.mode==='high'?cmp(v,mul(k16,w))>0n:cmp(mul(k16,v),w)<0n);if(ok){ck(hit.has(p.i),'literal far piece inside original ball');union.add(p.i);checks.rankCover++}
   }}
   ck(e.ids.every(i=>union.has(i))&&union.size===e.ids.length,'rank piece exact cover')
  }
  ck(covered.size===hit.size&&[...hit].every(i=>covered.has(i)),'all original hits assigned');checks.allHitCover+=hit.size;maxPieces=Math.max(maxPieces,excX.size+excT.size+4*far.size+unc.size+localGroups.size);maxLocal=Math.max(maxLocal,localGroups.size);let localCount=0;for(let [k,S] of localGroups){ck(AT.flagBins.has(k),'local cell flagged');for(let i of S){ck(P[i].yb===k&&hit.has(i),'local piece actual hit');checks.localBinCover++}localCount+=S.size;}for(let r=1;r<=hit.size;r++)if(localCount>=r/2&&localGroups.size){ck(Math.max(...[...localGroups.values()].map(S=>S.size))*localGroups.size>=r/2,'local depth witness');checks.localThreshold++;}
 }
 let bucketStats=0,privateNonzero=0;
 for(let [key,E] of pieceBuckets){let order=bins.get(key.substring(0,key.lastIndexOf(':')));ck(order!==undefined,'fixed bin order');
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let a=E[i],b=E[j],prev=0,switches=0;for(let p of order){let s=a.marks.has(p.i)&&!b.original.has(p.i)?1:b.marks.has(p.i)&&!a.original.has(p.i)?2:0;if(s){if(prev&&prev!==s)switches++;prev=s}}
   ck(switches<=64,'finite private alternation diagnostic');maxAlt=Math.max(maxAlt,switches);checks.privatePairs++;checks.privateSwitches+=switches;if(switches)privateNonzero++;
  }bucketStats+=E.length;
 }
 return {name:T.name,N:P.length,xLevels:xs.length,tLevels:ts.length,largestExponent:largestExp,smallestBinaryExponent:Math.min(-12*largestExp,...ts.map(logfloor)),maxLocal,distinctRatioBins:bins.size,validQueries:valid,maxPieces,maxUncertain,bucketStats,maxPrivateSwitches:maxAlt,privatePairsWithSwitch:privateNonzero};
}
let r=Array.from({length:10},(_,i)=>i+1),stocks=[
 buildStock('correlated angle clusters',r.flatMap(i=>[0,1,2,3].map(j=>[i,mul(qexp(i),add(one,D(j,-20)))]))),
 buildStock('scrambled angles with density',r.flatMap(i=>[0,1,2].map(j=>[i,mul(qexp(1+(i*3+j)%5),add(one,D(i*3+j,-16)))]))),
 buildStock('one angular bin with tiny gaps',r.flatMap(i=>[0,1,2].map(j=>[i,add(D(1,-2),D(3*i+j,-120))]))),
 buildStock('different enormous angular scales',[1,3,9,27].flatMap((i,k)=>[0,1,2,3].map(j=>[i+k,mul(qexp([1,10,100,500][k]),add(one,D(j,-200)))])))
 ];
let result={stocks:stocks.map(run),checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
