"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}

const pbase=[q(1,2),q(1,3),q(3,4),q(1),q(2,5),q(1,4),q(2,3),q(1,5),q(3,5),q(4,7)];
const lists=[
{labels:[0,1,2,3,4,5,6,7,8,9],keys:[3,-2,1,5,-4,0,4,-1,2,-3]},
{labels:[7,2,4,0,9,1,5,8],keys:[-4,2,-1,5,0,4,-3,1]},
{labels:[1,6,8,3,0,5,2],keys:[2,-5,3,-1,6,0,-3]}];
const bit=i=>1<<i, pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
function run(L){
 let n=L.labels.length,NM=1<<n,pts=L.keys.map(t=>[t,t*t]),p=L.labels.map(i=>pbase[i]);
 const right=(u,v,z)=>{let [a,b]=pts[u],[c,d]=pts[v],[e,f]=pts[z];return (c-a)*(f-b)-(d-b)*(e-a)<0};
 let tripleChecks=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let [a,b]=pts[i],[c,d]=pts[j],[e,f]=pts[k];assert((c-a)*(f-b)-(d-b)*(e-a)!==0);tripleChecks++}
 const allTrace=new Set([0,NM-1]);
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a||b){let sc=pts.map(x=>a*x[0]+b*x[1]),vals=[...new Set(sc)].sort((a,b)=>a-b);
  for(let j=1;j<vals.length;j++){let off=vals[j]+vals[j-1],m=0;for(let k=0;k<n;k++)if(2*sc[k]>off)m|=bit(k);allTrace.add(m);}
 }
 const records=new Map(),maskRecords=[],P=[],Ph=[];let recordsObserved=0,recordCap=0,prefixWindowChecks=0,hitCoverage=0;
 for(let mask=0;mask<NM;mask++){
  const sel=Array.from({length:n},(_,i)=>i).filter(i=>mask&bit(i)),ids=[],a=sel.length?sel[0]:-1,b=sel.length>=2?sel[1]:-1;
  let sup=(a>=0?bit(a):0)|(b>=0?bit(b):0),stop=b>=0?b-1:n-1,conf=((1<<(stop+1))-1)&~sup;
  function record(key,S,C,birth,death){
    assert(!(S&C));if(!records.has(key))records.set(key,{S,C,birth,death,masks:new Set()});
    const r=records.get(key);assert(r.S===S&&r.C===C&&r.birth===birth&&r.death===death);r.masks.add(mask);ids.push(r);recordsObserved++;
  }
  record("I"+a+","+b,sup,conf,0,stop);
  for(let u of sel)for(let v of sel)if(u!==v){
   let birth=Math.max(u,v);
   if(sel.some(z=>z<birth&&right(u,v,z)))continue;
   let kill=sel.find(z=>z>birth&&right(u,v,z)),end=kill===undefined?n-1:kill-1;
   let S=bit(u)|bit(v)|(kill===undefined?0:bit(kill)),C=0;
   for(let z=0;z<=end;z++)if(right(u,v,z))C|=bit(z);
   record("E"+u+","+v+","+(kill===undefined?-1:kill),S,C,birth,end);
  }
  assert(ids.length<=2*sel.length+1);recordCap++;
  let prob=q(1),half=q(1);for(let i=0;i<n;i++){
    let r=p[i],h=r.div(2),inside=Boolean(mask&bit(i));prob=prob.mul(inside?r:q(1).sub(r));half=half.mul(inside?h:q(1).sub(h));
  }P.push(prob);Ph.push(half);
  for(let t=0;t<n;t++){
   let pm=(1<<(t+1))-1,sm=pm&mask,active=ids.filter(r=>r.birth<=t&&t<=r.death);
   if(pop(sm)<2)assert(active.length===1);
   else{
    let edgeCount=0;for(let u of sel)if(u<=t)for(let v of sel)if(v<=t&&u!==v&&!sel.some(z=>z<=t&&right(u,v,z)))edgeCount++;
    assert(active.length===edgeCount);
   }
   for(let f of allTrace){
    let hit=f&pm;if(hit===0||hit&sm)continue;
    prefixWindowChecks++;
    let ok=active.some(r=>(r.C&hit)===hit);
    if(!ok)for(let i=0;i<active.length&&!ok;i++)for(let j=i+1;j<active.length;j++)if(((active[i].C|active[j].C)&hit)===hit){ok=true;break}
    assert(ok,"conflicts cover every missed prefix trace");hitCoverage+=pop(hit);
   }
  }
 }
 assert(Qsum(P).eq(1)&&Qsum(Ph).eq(1));
 let eventChecks=0,probabilityChecks=0,ratioChecks=0;
 for(let r of records.values()){
  let observed=q(0),observedH=q(0);for(let mask=0;mask<NM;mask++){
   let event=(mask&r.S)===r.S&&!(mask&r.C);assert(event===r.masks.has(mask),"necessary and sufficient lifetime event");eventChecks++;
   if(event){observed=observed.add(P[mask]);observedH=observedH.add(Ph[mask]);}
  }
  let prod=q(1),prodH=q(1),penalty=q(1);
  for(let i=0;i<n;i++){
   if(r.S&bit(i)){prod=prod.mul(p[i]);prodH=prodH.mul(p[i].div(2));}
   if(r.C&bit(i)){prod=prod.mul(q(1).sub(p[i]));prodH=prodH.mul(q(1).sub(p[i].div(2)));penalty=penalty.mul(q(1).sub(p[i].div(2)));}
  }
  assert(observed.eq(prod)&&observedH.eq(prodH));probabilityChecks++;
  assert(prod.cmp(prodH.mul(p2(pop(r.S))).mul(penalty))<=0);ratioChecks++;
 }
 let kAbs=n===10?3:n===8?4:5,splitChecks=0,inc=Array(n).fill(0),prefixLists=[];
 function split(l,r){if(r-l+1<kAbs||l===r)return null;let m=Math.floor((l+r)/2);if(m-l+1>=kAbs/2){prefixLists.push([l,m]);for(let i=l;i<=m;i++)inc[i]++}if(r-m>=kAbs/2){prefixLists.push([m+1,r]);for(let i=m+1;i<=r;i++)inc[i]++}return {l,m,r,left:split(l,m),right:split(m+1,r)}}
 let tree=split(0,n-1);for(let l=0;l<n;l++)for(let r=l;r<n;r++)for(let f of allTrace){let interval=((1<<(r+1))-1)&~((1<<l)-1),hit=interval&f;if(pop(hit)<kAbs)continue;let v=tree;while(v&&((r<=v.m)||(l>v.m)))v=r<=v.m?v.left:v.right;assert(v);let left=hit&((1<<(v.m+1))-1),right=hit&~((1<<(v.m+1))-1);assert(Math.max(pop(left),pop(right))>=kAbs/2);splitChecks++}
 assert(Math.max(...inc)<=Math.ceil(Math.log2(2*n)));return {n,splitChecks,prefixLists:prefixLists.length,tripleChecks,possibleTraces:allTrace.size,records:records.size,recordsObserved,recordCap,prefixWindowChecks,hitCoverage,eventChecks,probabilityChecks,ratioChecks};
}
function bigSpine(m){let H=m*m*m,N=1n<<BigInt(m**4),u=1n<<BigInt(m**4/3),R=N/u,b=56n*R,nH=u/16n,counts=[],prev=N;for(let l=0;l<H;l++){let next=N-BigInt(l+1)*(N-nH)/BigInt(H),leave=prev-next,bc=leave<b?leave:b;counts.push({n:prev,nNext:next,bc,lo:leave/bc,extra:leave%bc});prev=next;}assert(prev===nH);let maxMass=nH;for(let j=counts.length-1;j>=0;j--){let z=counts[j],vs=[maxMass];for(let i=0n;i<7n&&i<z.bc;i++)vs.push(z.lo+(i<z.extra?1n:0n));vs.sort((a,b)=>a>b?-1:a<b?1:0);maxMass=vs.slice(0,7).reduce((s,v)=>s+v,0n);}assert(maxMass*2n<=u);assert(counts.slice(0,Math.floor(H/2)).every(z=>z.n*2n>=N));return {m,NBits:m**4+1,depth:H,maxLeafHitBits:maxMass.toString(2).length,kBits:u.toString(2).length,activeToThresholdFloor1e6:(maxMass*1000000n/u).toString(),uniformProfileBudget:'1',sharedObjective:H,independentObjectiveLower:'H^2/8'};}
let banks=lists.map(run),spines=[3,6,9].map(bigSpine);console.log(JSON.stringify({banks,spines,totals:Object.fromEntries(Object.keys(banks[0]).filter(k=>k!=="n").map(k=>[k,banks.reduce((s,b)=>s+b[k],0)]))},null,2));