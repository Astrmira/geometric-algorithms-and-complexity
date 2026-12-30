"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
let result={physicalPowerChecks:0,queryOverlapChecks:0,physicalEligibleLabelIntervals:0,physicalExcess:0,physicalGroupIncidences:0,chainBanks:[],shiftGridChecks:0};
const M=48,R=20,step=30,stock=[],centers=[];
for(let i=0;i<M;i++)centers.push(v(0,0,step*i));
for(let i=0;i<M;i++)for(let x of [-3,3])for(let y of [-3,3])for(let dz of [-1,0,1])stock.push({p:v(x,y,step*i+dz),hit:[i],aux:true});
let info=[];
for(let i=0;i<M-1;i++){let id=stock.length,p=[q((i*13)%37-18,23),q((i*7)%31-15,19),q(step*i+step/2)];stock.push({p,hit:[i,i+1],aux:false});info.push(id)}
// Six private central marks per query, appended at deeper comb positions.
for(let i=0;i<M;i++)for(let j=0;j<6;j++){let id=stock.length,p=[q((i*17+j*3)%41-20,29),q((i*11+j*7)%37-18,31),q(step*i).add(q(j+1,8))];stock.push({p,hit:[i],aux:false});info.push(id)}
let H=Array.from({length:M},()=>new Set());for(let i=0;i<stock.length;i++)for(let j=0;j<M;j++){let z=norm(sub(stock[i].p,centers[j])).sub(R*R),hit=z.cmp(0)<0;assert(z.cmp(0)!==0&&hit===stock[i].hit.includes(j),"actual ball");if(hit)H[j].add(i);result.physicalPowerChecks++}
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){let c=[...H[i]].filter(x=>H[j].has(x)).length;assert(c===(j===i+1?1:0));result.queryOverlapChecks++}
// Every column has 3 private labels at each projected corner of a square.
// Deleting any 2 labels leaves one at each corner: common robust [-3,3]^2.
// Arbitrary selected comb-levels varying by column, all below the private-mark suffix.
let dep=Array.from({length:M},(_,i)=>(i*31+i*i*11)%M);
let allPairs=new Set(),order=[];for(let idx of Array.from({length:M},(_,i)=>i).sort((i,j)=>dep[i]-dep[j]||i-j)){let pos=order.findIndex(x=>x>idx);if(pos<0)pos=order.length;if(pos>0)allPairs.add(order[pos-1]+":"+idx);if(pos<order.length)allPairs.add(idx+":"+order[pos]);order.splice(pos,0,idx)}
let charge=new Set();for(let j=0;j<info.length;j++){let eligibility=Array.from({length:M},(_,i)=>i).filter(i=>dep[i]<=j),is=eligibility.map(i=>H[i].has(info[j])),L=is.map((a,i)=>a?i:-1).filter(i=>i>=0);for(let t=1;t<L.length;t++){assert(L[t]===L[t-1]+1,"eligible interval");let key=eligibility[L[t-1]]+":"+eligibility[L[t]];assert(allPairs.has(key)&&!charge.has(key),"adjacency charge");charge.add(key);result.physicalExcess++;}result.physicalGroupIncidences+=L.length;result.physicalEligibleLabelIntervals++}
assert(result.physicalGroupIncidences<=info.length+2*M);
for(let n of [64,256,1024,4096]){
 let ord=[],dep=Array.from({length:n},(_,i)=>(i*15485863+((i*i)%n)*2)%n),uniq=new Set(); // deterministic order, ties allowed
 let labels=[];for(let j of Array.from({length:n},(_,i)=>i).sort((i,j)=>dep[i]-dep[j]||i-j)){
  let pos=ord.findIndex(i=>i>j);if(pos<0)pos=ord.length;
  for(let [i,k] of [[ord[pos-1],j],[j,ord[pos]]]){if(i===undefined||k===undefined)continue;let key=i+":"+k;if(!uniq.has(key)){uniq.add(key);labels.push({i,k,threshold:Math.max(dep[i],dep[k])});}}
  ord.splice(pos,0,j)
 }
 // Batches with tied depths can create transient pairs; test only those still eligible-adjacent
 let checked=0;for(let L of labels){let ok=true;for(let j=L.i+1;j<L.k;j++)if(dep[j]<=L.threshold){ok=false;break;}if(!ok)continue;checked++}
 assert(uniq.size<=2*n);result.chainBanks.push({M:n,arbitraryCombDepth:n,everAdjacent:uniq.size,actualThresholdPairs:checked,chargeUpper:2*n})
}
// Exact shifted dyadic grid verification on exponentially tiny and huge rational triples.
for(let e of [-240,-80,-12,0,12,80,240])for(let j=0;j<12;j++){
 let d=e>=0?q(1n<<B(e)):dyad(-e),x=d.mul(q((j*13)%37-18,7)),y=d.mul(q((j*11)%31-15,5)),P=[[x,y],[x.add(d.mul(q(1,3))),y.add(d.mul(q(1,2)))],[x.add(d),y.sub(d.mul(q(1,4)))]];let L=d.mul(8),J=e+3;
 for(let coord=0;coord<2;coord++){let a=P.reduce((s,p)=>s.cmp(p[coord])<=0?s:p[coord],P[0][coord]),b=P.reduce((s,p)=>s.cmp(p[coord])>=0?s:p[coord],P[0][coord]),found=false;
  for(let tau of [q(0),q(1,3),q(2,3)]){let off=(J%2===0?tau:tau.neg());let z=a.div(L).sub(off),n=z.a/z.b;if(z.a<0n&&z.a%z.b!==0n)n--;let l=L.mul(q(n).add(off)),r=l.add(L);if(l.cmp(a)<0&&r.cmp(b)>0)found=true;}
  assert(found,"adjacent shifted dyadic grid");result.shiftGridChecks++;
 }
}
console.log(JSON.stringify(result,null,2));