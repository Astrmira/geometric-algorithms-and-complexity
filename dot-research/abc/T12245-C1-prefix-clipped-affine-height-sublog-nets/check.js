"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





const lt=(x,y)=>sub(x,y)[0]<0n,le=(x,y)=>!lt(y,x),min=(x,y)=>lt(x,y)?x:y,max=(x,y)=>lt(x,y)?y:x,key=x=>x.join("/");
let cnt={assertions:0,banks:0,groupedComponentBanks:0,samples:0,actualEnvelopeIntervals:0,actualLifespans:0,potentialCells:0,appearanceIff:0,exactProbabilityWeights:0,missedPrefixSuffixQueries:0,wholeConflictChecks:0,rankIntervalSplits:0};
function ck(x,s){cnt.assertions++;if(!x)throw Error(s)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
let rng=77139;function ri(n){rng=(1664525*rng+1013904223)>>>0;return rng%n}
const L=F(-4),R=F(5);
const val=(line,t)=>add(mul(line.a,t),line.b);
function gen(N,s){
 let out=[],xs=new Set;
 while(out.length<N*s){
  let a=F(ri(501)-250),b=F(ri(1991)-995);
  if(out.some(l=>eq(l.a,a)))continue;
  let crosses=out.map(l=>div(sub(l.b,b),sub(a,l.a)));
  if(crosses.some(t=>eq(t,L)||eq(t,R)||xs.has(key(t)))||new Set(crosses.map(key)).size!==crosses.length)continue;
  for(let t of crosses)xs.add(key(t));out.push({a,b,id:out.length,label:Math.floor(out.length/s)})
 }
 return out
}
function processBank(N,s,lines,exhaust){
 // all possible query t: exact crossings and open chambers.
 let ts=[L,R];
 for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){
  let t=div(sub(lines[j].b,lines[i].b),sub(lines[i].a,lines[j].a));
  if(lt(L,t)&&lt(t,R))ts.push(t)
 }
 ts.sort((a,b)=>eq(a,b)?0:lt(a,b)?-1:1);
 let testTs=ts.concat(ts.slice(1).map((t,i)=>div(add(ts[i],t),T)));
 if(!exhaust)testTs=testTs.filter((_,i)=>i%3===0);
 let bank=new Map;
 function env(S,u){
  let present=lines.filter(l=>l.label<=u&&(S>>l.label&1));
  if(!present.length)return [{uid:-1,lo:L,hi:R,ld:-1,rd:-1}];
  let cells=[];
  for(let f of present){
   let lo=L,hi=R,ld=-1,rd=-1;
   for(let g of present)if(g!==f){
    const diff=sub(f.a,g.a),t=div(sub(g.b,f.b),diff);
    if(diff[0]>0n){if(lt(t,hi)){hi=t;rd=g.id}}
    else{if(lt(lo,t)){lo=t;ld=g.id}}
   }
   if(lt(lo,hi))cells.push({uid:f.id,lo,hi,ld,rd})
  }
  ck(cells.length>0,"nonempty actual envelope");
  return cells
 }
 for(let S=0;S<(1<<N);S++){
  cnt.samples++;
  let byPrefix=[],map=new Map;
  for(let u=-1;u<N;u++){
   let E=env(S,u);byPrefix[u+1]=E;cnt.actualEnvelopeIntervals+=E.length;
   for(let rec of E){
    let k=[rec.uid,key(rec.lo),key(rec.hi),rec.ld,rec.rd].join("|"),runs=map.get(k)||[];
    if(runs.length&&runs[runs.length-1].e===u)runs[runs.length-1].e=u+1;
    else runs.push({...rec,v:u,e:u+1});
    map.set(k,runs)
   }
  }
  let cells=[];
  for(let runs of map.values())for(let rec of runs){
   let {uid,ld,rd,lo,hi,v,e}=rec,D=0,C=0;
   if(uid<0){
    ck(v===-1,"empty sentinel starts -1");
    if(e<N)D|=1<<e;for(let j=0;j<e;j++)C|=1<<j
   }else{
    let support=lines.find(l=>l.id===uid),defs=[uid,ld,rd].filter(i=>i>=0).map(i=>lines.find(l=>l.id===i).label);
    ck(v===Math.max(...defs),"start equals latest defining label");
    for(let i of defs)D|=1<<i;
    if(e<N){D|=1<<e;ck(lines.some(g=>g.label===e&&(lt(val(g,lo),val(support,lo))||lt(val(g,hi),val(support,hi)))),"actual end insertion cuts interval")}
    for(let g of lines)if(g.label<e&&(lt(val(g,lo),val(support,lo))||lt(val(g,hi),val(support,hi))))C|=1<<g.label
   }
   ck(pop(D)<=4&&!(D&C)&&(D&S)===D&&!(C&S),"stable definition and conflicts");
   let name=[uid,key(lo),key(hi),ld,rd,v,e].join("|"),old=bank.get(name);
   if(old){ck(old.D===D&&old.C===C,"canonical packet invariant");old.S.add(S)}else bank.set(name,{D,C,S:new Set([S])});
   cnt.actualLifespans++;cells.push({...rec,D,C})
  }
  ck(cells.length<=3*s*pop(S)+1,"linear incremental lifespans");
  if(exhaust||S%5===0)for(let t of testTs){
   let heights=Array.from({length:N},(_,i)=>lines.filter(g=>g.label===i).map(g=>val(g,t)).reduce(min));
   let values=heights.slice().sort((a,b)=>eq(a,b)?0:lt(a,b)?-1:1);
   values.push(add(values[values.length-1],O));
   for(let w of values){
    let hitMask=0;for(let i=0;i<N;i++)if(lt(heights[i],w))hitMask|=1<<i;
    for(let u=0;u<N;u++){
     let hits=hitMask&((1<<(u+1))-1);if(!hits||hits&S)continue;
     const choose=cells.filter(T=>T.v<=u&&u<T.e&&le(T.lo,t)&&le(t,T.hi));
     ck(choose.length>=1,"prefix query cell exists");cnt.missedPrefixSuffixQueries++;
     for(let T of choose){ck((hits&T.C)===hits,"whole missed prefix trace in one conflict");cnt.wholeConflictChecks++}
    }
   }
  }
 }
 for(let T of bank.values()){
   cnt.potentialCells++;
   for(let S=0;S<(1<<N);S++){ck(T.S.has(S)===((T.D&S)===T.D&&!(T.C&S)),"exact appearance iff");cnt.appearanceIff++;}
   const d=pop(T.D),c=pop(T.C);let w=0n;for(let S of T.S){let n=pop(S);w+=2n**BigInt(n)*3n**BigInt(N-n)}
   ck(w===2n**BigInt(d)*3n**BigInt(c)*5n**BigInt(N-d-c),"exact Bernoulli occurrence");cnt.exactProbabilityWeights++
 }
 cnt.banks++;if(s>1)cnt.groupedComponentBanks++
}
for(let N=4;N<=7;N++)for(let s=1;s<=2;s++)for(let rep=0;rep<5;rep++){
 const lines=gen(N,s);processBank(N,s,lines,N<=5);
 processBank(N,s,lines.map(l=>({...l,label:N-1-l.label})),N<=5)
}
// All rank intervals and all selected subsets: exact LCA split at k/2.
function tree(lo,hi){if(lo===hi)return {lo,hi};let mid=(lo+hi)>>1;return {lo,hi,left:tree(lo,mid),right:tree(mid+1,hi)}}
for(let N=2;N<=9;N++){let root=tree(0,N-1);
 for(let l=0;l<N;l++)for(let r=l+1;r<N;r++){
  let X=root;while(X.left&&(r<=X.left.hi||l>=X.right.lo))X=r<=X.left.hi?X.left:X.right;
  let M1=((1<<(X.left.hi+1))-1)^((1<<l)-1),M2=((1<<(r+1))-1)^((1<<X.right.lo)-1);
  for(let H=0;H<(1<<N);H++){let k=pop(H&(M1|M2));ck(Math.max(pop(H&M1),pop(H&M2))>=Math.ceil(k/2),"two clipped parts preserve half");cnt.rankIntervalSplits++}
 }
}
process.stdout.write(JSON.stringify(cnt)+"\n");