"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const out={relativeQueries:0,relativeSigns:0,relativeMarginChecks:0,additiveQueries:0,additiveSigns:0,thresholdQueries:0,thresholdSigns:0,thresholdPositive:0,thresholdNegative:0,thresholdZero:0,physicalQueries:0,physicalSigns:0,physicalPowerChecks:0,physicalPositiveRadii:0,physicalMarginChecks:0,dyadicAllocationBanks:[],countingBanks:[],inclusionEdges:0,splitPairChecks:0,splitMinimumChecks:0,shallowPlaneChecks:0};
let seed=123456789;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const sg=x=>x.cmp(0),S=(P,Q)=>dot(P.X,Q.a).add(Q.D.mul(P.H)).sub(Q.b);
function floor(x){return x.a>=0n?x.a/x.b:(x.a-x.b+1n)/x.b}
function rgrid(r,u,B){let step=u.div(4*B),z=r.abs().sub(u).div(step),t=floor(z.add(q(1,2)));A(t>=0n&&t<=BigInt(4*B));return u.add(step.mul(t)).mul(sg(r))}
function agrid(r,B,A0,a0){let step=q(1).div(A0).div(4*B),t=floor(r.div(step).add(q(1,2)));let r0=step.mul(t);A(r0.abs().cmp(q(1).div(a0).add(step))<=0);return r0}
function checkLin(P,Q,gamma,j,r0,kind){
 let vals=P.map(p=>S(p,Q));if(vals.some(x=>x.abs().cmp(gamma)<0))return false;
 let nontrivial=vals.some(x=>sg(x)>0)&&vals.some(x=>sg(x)<0);if(!nontrivial)return false;
 for(let i=0;i<P.length;i++){let p=P[i],Y=[...p.X];Y[j]=Y[j].add(r0.mul(p.H));let s=dot(Y,Q.a).sub(Q.b),err=s.sub(vals[i]);A(err.eq(Q.a[j].mul(r0).sub(Q.D).mul(p.H)),"actual linear projection exact score identity");A(err.abs().cmp(gamma.div(4))<=0,"actual preservation error at original margin");A(sg(s)===sg(vals[i]),"actual separated linear projection sign");
 out[kind+"Signs"]++;if(kind==="relative")out.relativeMarginChecks++}
 out[kind+"Queries"]++;return true;
}
function midThresholds(P,Q,gamma){let vals=P.map(p=>dot(p.X,Q.a).add(Q.D.mul(p.H))).sort((a,b)=>a.cmp(b)),bs=[];for(let i=1;i<vals.length;i++)if(vals[i].sub(vals[i-1]).cmp(gamma.mul(2))>=0)bs.push(vals[i].add(vals[i-1]).div(2));return bs}
for(let B of [1,2,8,31,64,257]){
 let gamma=dyad(B>32?80:20),P=range(23).map(i=>({X:v(q((i-11)*3),q((i*i+7*i)%53-26,3),q(i*i*i%89-44,4)),H:gamma.mul(q(rand(2*B+1)-B))}));
 P[22]={...P[0],X:[...P[0].X]};
 for(let p of P)A(p.H.abs().cmp(gamma.mul(B))<=0);
 for(let ex of [-120,-30,0,30,120])for(let j of [0,1,2])for(let neg of [-1,1]){
  let u=ex>=0?q(1n<<BigInt(ex)):dyad(-ex),r=u.mul(q(113+rand(100),113)).mul(neg),D=q(rand(5)+1,5).mul(rand(2)?1:-1),a=v(rand(9)-4,rand(9)-4,rand(9)-4);a[j]=D.div(r);
  let Q={a,D,b:q(0)},r0=rgrid(r,u,B);A(r0.sub(r).abs().div(r.abs()).cmp(q(1,4*B))<=0,"relative projected ratio grid");
  for(let b of midThresholds(P,Q,gamma).filter((_,i)=>i%5===0)){Q.b=b;checkLin(P,Q,gamma,j,r0,"relative")}
 }
 for(let rep=0;rep<45;rep++){
  let a=v(q(rand(21)-10,2),q(rand(21)-10,2),q(rand(21)-10,2)),D=q(rand(21)-10,10),j=rand(3);a[j]=q(rand(10)+1,2).mul(rand(2)?1:-1);
  let Q={a,D,b:q(0)},r0=agrid(D.div(a[j]),B,q(5),q(1,2));
  for(let b of midThresholds(P,Q,gamma).filter((_,i)=>i%7===0)){Q.b=b;checkLin(P,Q,gamma,j,r0,"additive")}
 }
}
function checkThreshold(P,Q,gamma,x0,q0){
 let vals=P.map(p=>S(p,Q));if(vals.some(z=>z.abs().cmp(gamma)<0))return false;
 if(!vals.some(x=>sg(x)>0)||!vals.some(x=>sg(x)<0))return false;
 let qq=Q.b.sub(dot(Q.a,x0)).div(Q.D);A(qq.sub(q0).abs().cmp(gamma.div(4))<=0);
 for(let i=0;i<P.length;i++){
  let p=P[i],X=sub(p.X,x0),d=p.H.sub(q0),rounded=dot(Q.a,X).add(Q.D.mul(d));A(rounded.sub(vals[i]).eq(Q.D.mul(qq.sub(q0))));
  let s=d.eq(0)?dot(Q.a,X):dot(Q.a,scale(X,q(1).div(d))).add(Q.D).mul(sg(d));A(sg(s)===sg(vals[i]),"actual projective strict sign on correctly reversed or zero chart");if(!d.eq(0)){let r=dot(Q.a,scale(X,q(1).div(d))).add(Q.D);A(d.mul(r).eq(rounded),"exact true projective score identity")}
  out.thresholdSigns++;out[d.cmp(0)>0?"thresholdPositive":d.cmp(0)<0?"thresholdNegative":"thresholdZero"]++;
 }
 out.thresholdQueries++;return true;
}
for(let gamma of [q(1,3),dyad(40),dyad(120)])for(let Qm of [1,5,32]){
 let x0=v(q(1n<<45n),q(-9),q(3,7)),P=range(35).map(i=>({X:add(x0,v(q(i-17,2),q(i*i%23-11,7),q(i*i*i%19-9,3))),H:gamma.mul(q(rand(8*Qm+1)-4*Qm,4))}));
 P[34]=P[2];
 for(let rep=0;rep<80;rep++){
  let a=v(q(rand(15)-7,2),q(rand(13)-6,3),q(rand(13)-6,3)),D=q(rand(4)+1,4).mul(rand(2)?1:-1),grid=rand(8*Qm+1)-4*Qm,q0=gamma.mul(q(grid,4)),qq=q0.add(gamma.mul(q(rand(3)-1,16)));
  let Q={a,D,b:dot(a,x0).add(D.mul(qq))};checkThreshold(P,Q,gamma,x0,q0)
 }
 // True pure-height queries and forced exact-zero denominator, separately chosen exact stock.
 let P0=[{X:add(x0,v(3,0,0)),H:gamma.mul(2)},{X:add(x0,v(-3,0,0)),H:gamma.mul(2)},{X:add(x0,v(0,0,0)),H:gamma.mul(-5)},{X:add(x0,v(0,0,0)),H:gamma.mul(5)}];
 checkThreshold(P0,{a:v(1,0,0),D:q(1),b:x0[0].add(gamma.mul(2))},gamma,x0,gamma.mul(2));
 let P1=[{X:x0,H:gamma.mul(3)},{X:x0,H:gamma.mul(-3)}];checkThreshold(P1,{a:v(0,0,0),D:q(-1),b:q(0)},gamma,x0,q(0));
}
for(let B of [2,8,32,96]){
 const gamma=dyad(34),P=[];
 for(let i=0;i<24;i++){let p=v(q(i-12,30),q((i*i%29)-14,40),gamma.mul(q(rand(2*B+1)-B,2))),den=q(1).add(norm(p)),x=scale(p,q(2).div(den)).concat([q(1).sub(norm(p)).div(den)]);A(norm(x).eq(1),"actual sphere point");
 let X=v(x[0],x[1],x[3]),H=x[2];A(H.abs().cmp(gamma.mul(B))<=0);P.push({X,H,p,x});
 }
 for(let rep=0;rep<36;rep++){
  let a=v(q(rand(5)-2,16),q(rand(5)-2,16),q(rand(5)+4,16)),D=q(rand(9)-4,16),Q={a,D,b:q(0)};A(norm(a).add(D.pow(2)).cmp(1)<=0);
  let j=2;A(a[j].cmp(q(1,4))>=0);let r0=agrid(D.div(a[j]),B,q(1),q(1,4));
  for(let b of midThresholds(P,Q,gamma).filter((_,i)=>i%7===0)){
   Q.b=b;let den=a[2].add(b);if(den.cmp(0)<=0)continue;let center=v(a[0],a[1],D).map(x=>x.div(den)),r2=norm(center).add(a[2].sub(b).div(den));if(r2.cmp(0)<=0)continue;out.physicalPositiveRadii++;
   let vals=P.map(p=>S(p,Q));if(vals.some(z=>z.abs().cmp(gamma)<0))continue;
   for(let i=0;i<P.length;i++){
    let p=P[i],actual=r2.sub(norm(sub(p.p,center))),cap=dot(v(a[0],a[1],D,a[2]),p.x).sub(b),Y=[...p.X];Y[j]=Y[j].add(r0.mul(p.H));let s=dot(Y,a).sub(b);
    A(cap.eq(vals[i])&&actual.mul(den).div(q(1).add(norm(p.p))).eq(cap),"true bounded ball power vs physical spherical score");out.physicalPowerChecks++;
    A(sg(s)===sg(cap)&&sg(actual)===sg(cap),"true physical ball projected sign");
    A(s.sub(cap).abs().cmp(gamma.div(4))<=0);out.physicalSigns++;out.physicalMarginChecks++;
   }out.physicalQueries++;
  }
 }
}
// Exact mean allocation with rational dyadic layer weights, choosing k_j=k*2^{-ceil(j/2)}/8.
for(let n of [37,120,700,1800]){
 let count=range(20).map(j=>j===0?n:Math.floor(n/(2**j*(j+1)**2)));let N=count.reduce((s,x)=>s+x,0),weighted=count.reduce((s,x,j)=>s+BigInt(x)*(1n<<BigInt(j)),0n);A(weighted<=BigInt(4*N));
 let k=q(Math.floor(n/5)+1),sum=q(0),charge=q(0);
 for(let j=0;j<count.length;j++){let d=1n<<BigInt(Math.ceil(j/2)),kj=k.div(q(8n*d));sum=sum.add(kj);charge=charge.add(q(count[j]*(1+j)).div(kj));A(q((1n+BigInt(j))*d,1n<<BigInt(j)).cmp(3)<=0)}
 A(sum.cmp(k)<0&&charge.cmp(q(weighted).mul(24).div(k))<=0,"exact geometric threshold allocation");out.dyadicAllocationBanks.push({N,k:k.str(),heightWeightedPop:weighted.toString(),allocatedSum:sum.str(),allocationCostProxy:charge.str()})
}
function choose(N,k){let out=[];function rec(i,sel){if(sel.length===k){out.push(sel.slice());return}for(let j=i;j<=N-(k-sel.length);j++){sel.push(j);rec(j+1,sel);sel.pop()}}rec(0,[]);return out}
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n},mask=ids=>ids.reduce((a,i)=>a|(1n<<BigInt(i)),0n);
for(let n of [6,8,10]){
 let pts=range(n).map(i=>v(i,i*i,i*i*i)),F=[];
 for(let s=0;s<(1<<n);s++){
  let bits=range(n).map(i=>(s>>i)&1),roots=[];for(let i=1;i<n;i++)if(bits[i]!==bits[i-1])roots.push(q(2*i-1,2));if(roots.length>3)continue;
  let coeff=[q(1)];for(let t of roots){let c=range(coeff.length+1).map(()=>q(0));for(let k=0;k<coeff.length;k++){c[k]=c[k].sub(coeff[k].mul(t));c[k+1]=c[k+1].add(coeff[k])}coeff=c}while(coeff.length<4)coeff.push(q(0));if((coeff[0].cmp(0)>0)!==Boolean(bits[0]))coeff=coeff.map(x=>x.neg());
  for(let i=0;i<n;i++){let sc=dot(coeff.slice(1),pts[i]).add(coeff[0]);A(sc.cmp(0)!==0&&Boolean(bits[i])===(sg(sc)>0))}
  F.push(BigInt(s));
 }
 // Actual oriented supporting triple counts versus shallow trace counts.
 let byL=range(n+1).map(()=>0),tri=range(n+1).map(()=>0);for(let f of F)byL[pop(f)]++;
 for(let ids of choose(n,3)){let vals=range(n).map(i=>ids.reduce((z,j)=>z*(i-j),1)),pos=vals.filter(x=>x>0).length,neg=vals.filter(x=>x<0).length;tri[pos]++;tri[neg]++;out.shallowPlaneChecks++}
 for(let l=0;l<=n;l++)A(byL.slice(0,l+1).reduce((a,b)=>a+b,0)<=2+8*tri.slice(0,l+1).reduce((a,b)=>a+b,0));
 // Split pair identity and weighted one-inclusion graph checked on exact subsets.
 for(let rep=0;rep<40;rep++){
  let A0=mask(range(n).filter(()=>rand(3)===0)),G=new Map;for(let f of F){let h=f&A0;G.set(h,[...(G.get(h)??[]),f])}
  for(let C of G.values()){
   let tot=0,tw=0;for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)tot+=pop(C[i]^C[j]);for(let x=0;x<n;x++)if(!(A0&(1n<<BigInt(x)))){let w1=C.filter(f=>f&(1n<<BigInt(x))).length,w0=C.length-w1;tw+=w0*w1;A(Math.min(w0,w1)*C.length>=w0*w1);out.splitMinimumChecks++}A(tot===tw,"exact weighted split pair count");out.splitPairChecks++;
  }
  let w=[...G.entries()],e=0,sm=0;for(let i=0;i<w.length;i++)for(let j=0;j<i;j++)if(pop(w[i][0]^w[j][0])===1){e++;sm+=Math.min(w[i][1].length,w[j][1].length)}A(e<=4*w.length&&sm<=4*F.length,"actual one-inclusion weighted edge bound");out.inclusionEdges+=e;
 }
 out.countingBanks.push({n,actualCubicHalfspaceTraces:F.length,shallowBySize:byL,orientedTriplesByDepth:tri})
}
console.log(JSON.stringify(out,null,2));
