"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
const key=p=>p.map(x=>x.str()).join("|");
const result={banks:[],powerChecks:0,exactPairWallChecks:0,strictWallGapChecks:0,robustEndpointChecks:0,overlapChecks:0,privateSqrtBisectionChecks:0};
function rootApprox(x,h){
 let lo=q(0),hi=q(2);A(x.cmp(0)>0&&x.cmp(4)<0,"positive root target");
 while(hi.pow(2).sub(lo.pow(2)).cmp(h.div(10))>0){let md=lo.add(hi).div(2);if(md.pow(2).cmp(x)<=0)lo=md;else hi=md;}
 A(lo.pow(2).sub(x).abs().cmp(h.div(10))<=0,"private rational square root");result.privateSqrtBisectionChecks++;
 return lo;
}
for(let m of [2,3,5,8,16,32]){
 let d=q(1,10*m),eps=d.div(10),h=d.pow(2).div(4),e2=eps.pow(2),ts=range(m).map(i=>q(1).add(d.mul(i)));
 let balls=[],stock=[],shared=0;
 for(let a of [0,1])for(let i of range(m)){
   let c=a===0?v(q(-1,2),eps.mul(ts[i]).mul(2),0):v(q(1,2),0,eps.mul(ts[i]).mul(2));
   let r2=norm(c).sub(e2.mul(ts[i].pow(2)).mul(2)).add(e2.mul(h));A(r2.cmp(0)>0,"true positive radius");
   balls.push({c,r2}); 
 }
 function power(p,j){let b=balls[j];return norm(sub(p,b.c)).sub(b.r2)}
 for(let i of range(m))for(let j of range(m)){
   let y=ts[i],z=ts[j],x=e2.mul(y.pow(2).sub(z.pow(2))),p=v(x,eps.mul(y),eps.mul(z));
   A(x.abs().cmp(e2.div(2))<0,"shared projection in robust interval");
   let qa=power(p,i),qb=power(p,m+j);A(qa.eq(qb)&&qa.cmp(0)<0,"exact negative pair tie");
   let df=sub(balls[i].c,balls[m+j].c);A(!df[1].eq(0)||!df[2].eq(0),"nonzero planar power wall normal");
   for(let k of range(2*m))if(k!==i&&k!==m+j){
     A(power(p,k).cmp(0)>0,"strict other disks excluded on exact wall");result.strictWallGapChecks++;
   }
   stock.push({p,hits:[i,m+j],kind:"shared"});shared++;result.exactPairWallChecks++;
 }
 for(let a of [0,1])for(let i of range(m))for(let s0 of [-1,1])for(let j of [6,7,8,9]){
   let s=q(s0*j,10),t=ts[i],x=e2.mul(s),tar=t.pow(2).add(h.div(2)).sub(s).sub(e2.mul(s.pow(2)));
   let z=rootApprox(tar,h),p=a===0?v(x,eps.mul(t),eps.mul(z).neg()):v(x.neg(),eps.mul(z).neg(),eps.mul(t));
   let own=a*m+i,pw=power(p,own);
   A(pw.cmp(e2.mul(h).mul(q(-3,5)))>=0&&pw.cmp(e2.mul(h).mul(q(-2,5)))<=0,"private depth band");
   stock.push({p,hits:[own],kind:"private"});
 }
 A(new Set(stock.map(x=>key(x.p))).size===stock.length,"distinct stock points");
 let inc=Array.from({length:2*m},()=>new Set()),edges=new Set();
 for(let p of stock){
   let hit=[];for(let j of range(2*m)){let g=power(p.p,j);A(!g.eq(0),"strict stock-ball margin");result.powerChecks++;if(g.cmp(0)<0){hit.push(j);inc[j].add(key(p.p))}}
   A(hit.join(",")===p.hits.join(","),"actual full trace labels");
   if(hit.length===2)edges.add([hit[0],hit[1]].join(","));
 }
 for(let j of range(2*m)){
   A(inc[j].size===m+8,"uniform actual query size");
   for(let s0 of [-1,1]){
     let ps=stock.filter(x=>x.hits.includes(j)&&x.p[0].mul(s0).cmp(e2.div(2))>0);
     A(ps.length===4&&ps.every(x=>x.hits.length===1),"four private endpoints per side");result.robustEndpointChecks++;
   }
   for(let k of range(j)){let it=[...inc[j]].filter(x=>inc[k].has(x)).length;A(it===(k<m&&j>=m?1:0),"exact overlap opposite groups");result.overlapChecks++}
 }
 A(edges.size===m*m,"static hit connectivity requires all complete bipartite edges");
 result.banks.push({m,queries:2*m,labels:stock.length,querySize:m+8,shared,private:stock.length-shared,requiredEdges:edges.size,pairOverlapMax:1});
}
console.log(JSON.stringify(result,null,2));
