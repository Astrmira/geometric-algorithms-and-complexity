"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
const out={banks:[],singletonAllTests:0,guardPairChecks:0,powerIdentityChecks:0,physicalSigns:0,translationChecks:0,scaleCoverageBanks:[],scaleIntervalChecks:0};
for(let [k,a,L]of [[4,4,8],[4,6,8],[5,4,20],[6,6,40]]){
 let M=1n<<B(a*k),slopemax=M/(4n*B(k)),m=L*a*k,g=q(1n,(1n<<B(m+3))*M);
 let theta=dyad(2*m+2*a*k+20);
 let rows=[{b:0n,c:3n},{b:1n,c:7n},{b:3n,c:11n},{b:slopemax/2n,c:M/5n},{b:slopemax-1n,c:M/3n}];
 let base=[],seen=new Set;
 for(let {b,c}of rows)for(let i=0;i<k;i++){let j=b*B(i)+c,key=i+","+j;A(j<M);if(!seen.has(key)){seen.add(key);base.push({i:B(i),j})}}
 for(let i=0;i<k;i++){let j=M-1n-B(i),key=i+","+j;if(!seen.has(key)){seen.add(key);base.push({i:B(i),j})}}
 let local=0,guard=0;
 function phys(X,Y){return v(Y,theta.mul(X),theta.mul(X.pow(2)),theta.mul(X).mul(Y))}
 for(let {b,c}of rows){
  const mu=q(b,M),nu=q(c,M).add(g.mul(3)),W=g,center=v(nu,mu.mul(nu).neg().div(theta),mu.pow(2).neg().div(theta.mul(2)),mu.div(theta)),R2=norm(center.slice(1)).add(W.pow(2));
  for(let {i,j}of base)for(let w of [0,1,2,3,5]){
   let X=q(i),Y=q(j,M).add(g.mul(2*w+1)),ell=Y.sub(mu.mul(X)).sub(nu),sign=ell.abs().cmp(W)<0;
   const ours=j===b*i+c&&w===1;
   A(sign===ours,"original singleton prefix strip v=1 exact incidence and both guards");
   out.singletonAllTests++;local++;
   if(j===b*i+c&&(w===0||w===2)){A(ell.abs().eq(g.mul(2))&&!sign,"actual original neighboring singleton labels are symmetric misses");out.guardPairChecks++;guard++}
   if(w===1){A(Y.sub(g.mul(3)).eq(q(j,M)),"translate actual word-one base back to small-bit grid");out.translationChecks++}
   const p=phys(X,Y),actual=norm(sub(p,center)).sub(R2),formula=ell.pow(2).sub(g.pow(2)).add(theta.pow(2).mul(X.pow(2).add(X.pow(4)).add(X.pow(2).mul(Y.pow(2)))));
   A(actual.eq(formula),"original note75 true 4D ball exact power identity");
   A((actual.cmp(0)<0)===ours,"all actual original interior singleton ball signs");
   out.powerIdentityChecks++;out.physicalSigns++;
  }
 }
 out.banks.push({k,a,wordMultiplier:L,wordLength:m,baseLabels:base.length,queries:rows.length,actualTests:local,neighborMissChecks:guard});
}
// The original two staggered trees still cover every integer target exponent
// when m=L*a*k with any integer L>=8.
for(let L of [8,9,15,40,100]){
 let k0=8,p4=0,p6=0,intervals=[];
 for(let j=0;j<=10;j++){
  let k=k0*(1<<j);
  for(let a of [4,6]){
   let p=a===4?p4:p6,lo=p+a*k,hi=lo+L*a*k;
   intervals.push({lo,hi,a,k});
   let pnext=p+(L+1)*a*k+Math.log2(k)-1;
   if(a===4)p4=pnext;else p6=pnext;
  }
 }
 intervals.sort((a,b)=>a.lo-b.lo);
 let covered=intervals[0].hi;for(let iv of intervals.slice(1)){A(iv.lo<=covered+1,"staggered all-scale interval coverage under larger multiplier");covered=Math.max(covered,iv.hi);out.scaleIntervalChecks++}
 out.scaleCoverageBanks.push({multiplier:L,intervals:intervals.length,from:intervals[0].lo,to:covered});
}

out.fixedSequenceGuardBanks=[];out.fixedSequenceIsolationChecks=0;out.fixedSequenceIndexChecks=0;
let guards=[],requests=[],prevEnd=0n;
for(let J of [2,3,4,5]){
 let k=1<<J,a=4,M=1n<<B(a*k),m=k*k,g=q(1n,(1n<<B(m+3))*M),scale0=dyad(J+4).div(16*k),Y0=q(100).add(dyad(J));
 let nBase=B(k)*M/2n,first=1n<<B(16*k*k),end=first+3n*nBase;
 A(first>prevEnd,"scheduled guard blocks disjoint despite full cardinalities");prevEnd=end;out.fixedSequenceIndexChecks++;
 let rows=[{b:0n,c:3n},{b:1n,c:7n},{b:3n,c:11n},{b:M/(8n*B(k)),c:M/5n}],seen=new Set,labels=0,maxBits=0;
 for(let {b,c}of rows)for(let i=0;i<k;i++){
  let j=b*B(i)+c,key=i+","+j;if(seen.has(key))continue;seen.add(key);
  for(let w of [0,1,2]){
   let X=scale0.mul(i),Y=Y0.add(scale0.mul(q(j,M).add(g.mul(2*w+1))));
   guards.push({J,X,Y,i:B(i),j,w});labels++;
   let bits=Math.max(X.a.toString(2).length,X.b.toString(2).length,Y.a.toString(2).length,Y.b.toString(2).length);maxBits=Math.max(maxBits,bits);
   A(bits<first.toString(2).length,"rational guard bit length is O(log slot index)");out.fixedSequenceIndexChecks++;
  }
 }
 for(let {b,c}of rows)requests.push({J,mu:q(b,M),nu:Y0.add(scale0.mul(q(c,M).add(g.mul(3)))),W:scale0.mul(g),b,c});
 out.fixedSequenceGuardBanks.push({J,k,guardWordBits:m,actualSampledLabels:labels,fullBlockLogUpper:end.toString(2).length,largestCoordinateBits:maxBits});
}
for(let R of requests){
 for(let p of guards){
  let hit=p.Y.sub(R.mu.mul(p.X)).sub(R.nu).abs().cmp(R.W)<0;
  let expected=p.J===R.J&&p.j===R.b*p.i+R.c&&p.w===1;
  A(hit===expected,"fixed guard boxes isolate every actual original-type singleton request");out.fixedSequenceIsolationChecks++;
 }
 for(let x of [q(-1),q(0),q(1)])for(let y of [q(-5),q(0),q(5),q(90),q(91)]){
  A(y.sub(R.mu.mul(x)).sub(R.nu).abs().cmp(R.W)>0,"guard requests strictly miss original-region and filler controls");out.fixedSequenceIsolationChecks++;
 }
}
for(let p of guards)for(let s of [q(0),q(1),q(3)])for(let t of [q(-10),q(0),q(10)]){
 A(p.Y.sub(s.mul(p.X)).sub(t).abs().cmp(2)>0,"original bounded strip controls miss all guard stocks");out.fixedSequenceIsolationChecks++;
}
console.log(JSON.stringify(out,null,2))