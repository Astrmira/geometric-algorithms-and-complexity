"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<=0?a:b;
function logSmall(x,K=18){let z=x.sub(1).div(x.add(1)),z2=z.pow(2),p=z,s=q(0);
 for(let k=0;k<K;k++){s=s.add(p.div(2*k+1));p=p.mul(z2)}
 let lo=s.mul(2),tail=p.mul(2).div((2*K+1)).div(q(1).sub(z2));return [lo,lo.add(tail)];
}
const log2=logSmall(q(2));
function logBounds(x){let t=x,e=0;while(t.cmp(2)>0){t=t.div(2);e++}
 let L=logSmall(t);return [L[0].add(log2[0].mul(e)),L[1].add(log2[1].mul(e))]}
function isqrt(n){if(n===0n)return 0n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}

let intervalCubeSigns=0,fullIntervalHits=0,intervalDistinctChecks=0,foreignProjectionChecks=0,boxMassChecks=0;const stages=[];
for(let [step,M] of [[1,4],[2,8],[3,16],[4,32],[5,64]]){
 let D=10000n*B(M)**2n,E=100n*D**3n,xnum=[],lo=[],hi=[],mn=[],mx=[];
 for(let i=1;i<=M;i++){let [a,b]=logBounds(q(i)),q0=a.mul(q(D**2n)),X=isqrt(q0.a/q0.b),center=X*(E/D),l=center-1n,r=center+1n;xnum.push(X);lo.push(l);hi.push(r);mn.push(l<=0n&&r>=0n?0n:(l*l<r*r?l*l:r*r));mx.push(l*l>r*r?l*l:r*r);
  if(i>1){A(lo[i-1]>hi[i-2],"positive-length disjoint coordinate intervals");intervalDistinctChecks++}
 }
 let [rl,rh]=logBounds(q(2*M+1,2)),ss=rl.mul(q(D)),Rnum=ss.a/ss.b,radius2=q(Rnum,D),rhs=Rnum*(E**2n/D);
 let count=0,maxBox=0;
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)for(let k=0;k<M;k++){
  let pr=(i+1)*(j+1)*(k+1),hit=pr<=M;
  if(hit){A(mx[i]+mx[j]+mx[k]<rhs,"every point of actual interval cube strictly inside ball");count++;maxBox=Math.max(maxBox,pr);fullIntervalHits++}
  else A(mn[i]+mn[j]+mn[k]>rhs,"every point of actual interval cube strictly outside ball");
  intervalCubeSigns++;
 }
 let center=dyad(step),cell=dyad(step+3),lamb=cell.div(10*M),placed=lo.map((x,i)=>[center.add(q(x,E).mul(lamb)),center.add(q(hi[i],E).mul(lamb))]),ballR2=radius2.mul(lamb.pow(2));
 for(let [a,b] of placed)A(a.cmp(center.sub(cell))>0&&b.cmp(center.add(cell))<0,"entire atomless interval lies in assigned cell");
 A(ballR2.cmp(cell.pow(2))<0,"entire scaled ball inside the component's coordinate cell");
 let w=dyad(step),mass=w.pow(3).mul(q(count,M**3)),maxMass=w.pow(3).mul(q(1,M**2));A(maxBox===M&&mass.div(maxMass).eq(q(count,M)),"fixed product component exact box mass deficit");boxMassChecks++;
 stages.push({step,M,count,maxBox,mass,maxMass,center,cell,placed,ballR2});
}
for(let i=0;i<stages.length;i++)for(let j=0;j<stages.length;j++)if(i!==j){
 let c=stages[i].center;
 for(let [a,b] of stages[j].placed){let dist=c.cmp(a)<0?a.sub(c):c.cmp(b)>0?c.sub(b):q(0);A(dist.pow(2).cmp(stages[i].ballR2)>0,"every foreign step interval misses the actual ball projection");foreignProjectionChecks++}
}
const stageOut=stages.map(z=>({step:z.step,M:z.M,actualEntireIntervalHits:z.count,maxRankBox:z.maxBox,mass:z.mass.str(),maxBoxMass:z.maxMass.str(),deficit:z.mass.div(z.maxMass).str()}));
// Explicit shifted infinite repeating-tail digital quantile net controls.
function chooseMod(n,k,b){if(k<0||k>n)return 0;let a=Array(k+1).fill(0);a[0]=1;for(let i=1;i<=n;i++)for(let j=Math.min(i,k);j>0;j--)a[j]=(a[j]+a[j-1])%b;return a[k]}
function powMod(a,n,b){let x=1;for(let k=0;k<n;k++)x=x*a%b;return x}
function polyDigits(f,b,m){let a=[];for(let k=0;k<m;k++){a.push(f%b);f=Math.floor(f/b)}return a}
let shiftedPrefixChecks=0,shiftedPatterns=0,nonboundaryChecks=0,quantileNestingChecks=0,quantileBoxChecks=0,randomBoxBanks=0;
let levels=[],prev=new Set,b=3;
for(let m=0;m<=8;m++){
 let table=range(3).map(i=>range(m).map(j=>range(m).map(k=>k<j?0:chooseMod(k,j,b)*powMod(i,k-j,b)%b))),pts=[],set=new Set,DD=b**m;
 for(let f=0;f<DD;f++){
  let cf=polyDigits(f,b,m),prefix=range(3).map(i=>{let p=0;for(let j=0;j<m;j++)p=p*b+(cf.reduce((s,x,k)=>(s+x*table[i][j][k])%b,0)+j%2)%b;return p}),tail=m%2?3:1,
      coord=prefix.map(p=>q(8n*B(p)+B(tail),8n*B(DD)));
  for(let x of coord){A(x.cmp(0)>0&&x.cmp(1)<0&&x.b%2n===0n,"shifted rational quantile point inside and never base-3 boundary");nonboundaryChecks++}
  set.add(coord.map(x=>x.str()).join(","));pts.push({prefix,coord});
 }
 for(let key of prev){A(set.has(key),"infinite shift gives exactly nested quantile coordinates");quantileNestingChecks++}prev=set;
 for(let l0=0;l0<=m;l0++)for(let l1=0;l1<=m-l0;l1++)for(let l2=0;l2<=m-l0-l1;l2++){
  let ls=[l0,l1,l2],C=new Set(pts.map(z=>z.prefix.map((p,i)=>Math.floor(p/b**(m-ls[i]))).join(","))),want=b**(l0+l1+l2);
  A(C.size===want,"all strict shifted quantile prefix cells present");shiftedPrefixChecks++;shiftedPatterns+=want;
 }
 levels.push(pts.map(z=>z.coord));
}
// Test arbitrary strictly open rational quantile boxes for which a checked polynomial depth is enough.
let sd=9731,rand=n=>{sd=(1664525*sd+1013904223)>>>0;return sd%n};
for(let trial=0;trial<1000;trial++){
 let box=range(3).map(()=>{let l=rand(33),r=rand(33);return [q(Math.min(l,r),32),q(Math.max(l,r),32)]});
 let vol=box.map(([l,r])=>r.sub(l)).reduce((a,b)=>a.mul(b),q(1));if(vol.cmp(0)===0)continue;
 // Directly find one base-3 cell of comparable volume strictly inside each interval.
 let ls=[],indices=[];
 for(let [l,r] of box){
  let good=false;for(let k=0;k<=8&&!good;k++){let D=3**k;
   let j=Number((l.mul(D).a/l.mul(D).b))+1; // strict left interior
   if(q(j+1,D).cmp(r)<0){ls.push(k);indices.push(j);A(q(1,D).mul(12).cmp(r.sub(l))>=0,"base-3 subinterval volume fraction");good=true;}
  }
  A(good,"rational quantile interval has a strict elementary cell");
 }
 let m=ls.reduce((a,b)=>a+b,0);if(m>8)continue;randomBoxBanks++;
 A(levels[m].some(z=>z.every((x,i)=>x.cmp(box[i][0])>0&&x.cmp(box[i][1])<0)),"shifted quantile net hits arbitrary strict coordinate box");quantileBoxChecks++;
}
const result={intervalCubeSigns,fullIntervalHits,intervalDistinctChecks,foreignProjectionChecks,boxMassChecks,stages:stageOut,shiftedPrefixChecks,shiftedPatterns,nonboundaryChecks,quantileNestingChecks,quantileBoxChecks,randomBoxBanks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
