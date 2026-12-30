"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function floor(x){let n=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)n--;return n}
let banks=[],quantizationChecks=0,scoreChecks=0,actualMarginChecks=0,actualQueries=0,interiorHits=0,witnessWindows=0,interiorPairs=0,commonMaxChecks=0,duplicateHits=0,plyChecks=0,uniqueInteriorPairs=0;
for(let L of [4,16,64,120,200,400]){
 let gamma=dyad(L),s=dyad(L+4),pitch=gamma.div(16),stock=[],groups=[],depth=4;
 for(let g=0;g<4;g++){let sy=g<2?1:-1,sx=g%2?1:-1,list=[];
  for(let j=0;j<=20;j++){let t=s.mul(j).add(s.mul(q(g-1,1024))),labels=[],num=(g+j)%3===0?2:1;
   for(let k=0;k<num;k++){let e=v(gamma.mul(8*sx).add(pitch.mul(q(k,32))),gamma.mul(8*sy).sub(pitch.mul(q(k,32))),pitch.mul(q(k,32))),eh=e.map(x=>pitch.mul(q(floor(x.div(pitch).add(q(1,2))))));A(vecEq(eh,v(gamma.mul(8*sx),gamma.mul(8*sy),0)),'same rounded cell for repeated keys, exact noise grouping');quantizationChecks++;
    let row={idx:stock.length,g,j,t,e,eh};stock.push(row);labels.push(row)
   }
   list.push(labels);
  }
  groups.push(list);
 }
 let W=new Map();for(let g=0;g<4;g++)for(let j=depth+1;j<groups[g].length-depth-1;j++){let lo=groups[g][j-depth-1][0].t,hi=groups[g][j+depth+1][0].t;for(let x of groups[g][j])W.set(x.idx,{lo,hi,j,g})}
 for(let w of W.values())for(let t of [w.lo,w.hi]){let active=[...W.values()].filter(x=>x.lo.cmp(t)<=0&&x.hi.cmp(t)>=0);A(active.length<=4*(2*depth+3)*depth,'literal bounded closed rank-window active ply at all starts and ends');plyChecks++}
 let pairs=new Set(),localQ=0;
 for(let j=6;j<=14;j++)for(let ax=0;ax<2;ax++)for(let sign of [-1,1]){
  let t0=s.mul(j),ell=ax===0?v(q(sign,2),0,0):v(0,q(sign,2),0),H=[],Hset=new Set(),K=gamma.mul(128).div(s.pow(2));
  for(let x of stock){let f=K.mul(x.t.sub(t0).pow(2)).neg(),a=f.add(dot(ell,x.e)),b=f.add(dot(ell,x.eh));A(a.abs().cmp(gamma)>=0&&b.cmp(0)===a.cmp(0),'true separated quadratic key plus vector score, all quantized signs preserved');scoreChecks++;actualMarginChecks++;
    let hit=(ax===0?(x.g%2?1:-1):(x.g<2?1:-1))===sign&&x.j===j;A((a.cmp(0)>0)===hit,'actual deliberately constructed exact shallow trace selecting two cells at common key window');if(hit){H.push(x);Hset.add(x.idx);}}
  A(H.length>=2&&H.length<=4,'actual nontrivial shallow size ≤4');actualQueries++;localQ++;
  let lo=null,hi=null;
  for(let a of H){let w=W.get(a.idx);A(w!==undefined,'actual shallow label is interior in its cell');interiorHits++;A(groups[a.g][a.j-1].every(z=>!Hset.has(z.idx))&&groups[a.g][a.j+1].every(z=>!Hset.has(z.idx)),'strict same-cell missed neighboring keys');witnessWindows++;
   A(w.lo.cmp(t0)<=0&&w.hi.cmp(t0)>=0,'rank window contains true actual unique polynomial maximum');
   lo=lo===null?w.lo:max(lo,w.lo);hi=hi===null?w.hi:(hi.cmp(w.hi)<=0?hi:w.hi);}
  A(lo.cmp(t0)<=0&&hi.cmp(t0)>=0,'actual common maximum for every interior hit');commonMaxChecks++;
  for(let i=0;i<H.length;i++)for(let j0=i+1;j0<H.length;j0++){let a=H[i],b=H[j0],x=W.get(a.idx),y=W.get(b.idx);A(x.lo.cmp(y.hi)<=0&&y.lo.cmp(x.hi)<=0,'all genuine interior pairs charged to overlapping rank intervals');interiorPairs++;pairs.add(a.idx+'/'+b.idx);if(a.g===b.g&&a.t.eq(b.t))duplicateHits++}
 }
 uniqueInteriorPairs+=pairs.size;banks.push({L,N:stock.length,actualQueries:localQ,uniqueInteriorPairs:pairs.size});
}
const result={banks,quantizationChecks,scoreChecks,actualMarginChecks,actualQueries,interiorHits,witnessWindows,interiorPairs,commonMaxChecks,duplicateHits,plyChecks,uniqueInteriorPairs};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
