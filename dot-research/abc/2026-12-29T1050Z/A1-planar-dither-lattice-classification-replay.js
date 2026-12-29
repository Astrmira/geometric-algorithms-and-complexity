// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

function add(a,b){return a.map((v,i)=>v.add(b[i]))}function sub(a,b){return a.map((v,i)=>v.sub(b[i]))}function sc(a,s){return a.map(v=>v.mul(s))}function neg(a){return sc(a,-1)}function dot(a,b){return sum(a.map((v,i)=>v.mul(b[i])))}function cross(a,b){return a[0].mul(b[1]).sub(a[1].mul(b[0]))}function key(a){return a.map(x=>x.str()).join(",")}function abs(v){return v.abs()}
const origin=[z,z], vec=(a,b)=>[q(a),q(b)];
function area(P){let A=z;for(let i=0;i<P.length;i++)A=A.add(cross(P[i],P[(i+1)%P.length]));return A.div(2)}
function linInt(P,n){let v=z;for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length];v=v.add(cross(a,b).mul(dot(n,add(a,b))).div(6))}return v}
function clip(P,n){let ret=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],l=dot(n,a),r=dot(n,b);if(l.cmp(0)>=0)ret.push(a);if(l.cmp(0)*r.cmp(0)<0)ret.push(add(a,sc(sub(b,a),l.div(l.sub(r)))))}return ret.filter((a,i,x)=>i===0||key(x[i-1])!==key(a))}
function fn(A,p){return sum(A.map(a=>abs(dot(a,p))))}
function intF(A,P){return sum(A.map(a=>linInt(clip(P,a),a).add(linInt(clip(P,neg(a)),neg(a)))))}
function upper(a){return a[1].cmp(0)>0||a[1].eq(0)&&a[0].cmp(0)>0?0:1}
function normBall(A,R=one){let rays=A.flatMap(a=>{let r=[a[1].neg(),a[0]];return [r,neg(r)]});rays.sort((a,b)=>upper(a)-upper(b)||-cross(a,b).cmp(0));return rays.map(p=>sc(p,R.div(fn(A,p))))}
function inside(P,x){let strict=true;for(let i=0;i<P.length;i++){let c=cross(sub(P[(i+1)%P.length],P[i]),sub(x,P[i]));if(c.cmp(0)<0)return -1;if(c.eq(0))strict=false}return strict?1:0}
function inverseBasis(a,b,p){let D=cross(a,b);return [cross(p,b).div(D),cross(a,p).div(D)]}
function fromBasis(a,b,p){return add(sc(a,p[0]),sc(b,p[1]))}
function fl(x){let a=x.n/x.d;if(x.n<0n&&x.n%x.d)a--;return Number(a)}
function reduce(P,x){let f=x.map(fl),hit=[];for(let i=f[0]-1;i<=f[0]+2;i++)for(let j=f[1]-1;j<=f[1]+2;j++){let r=sub(x,vec(i,j)),inr=inside(P,r);if(inr>=0)hit.push({r,i,j,inr})}
 assert(hit.length>0,"lattice coverage");assert(hit.filter(v=>v.inr===1).length<=1,"lattice disjoint interiors");assert(hit.filter(v=>v.inr===1).length===0||hit.length===1,"interior meets no other tile");return {r:hit[0].r,hit:hit.length}}
let out={normBanks:0,vertices:0,polygonMoments:0,convexityChecks:0,latticeBanks:0,latticeGridPoints:0,boundaryMultiple:0,hexStrictBasisChecks:0,integerPackingChecks:0,torusDitherMultisets:0,torusDitherValues:0,finiteCodes:[],strictStationRows:0,terminalControls:0,special:{}};
let seed=550903;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function checkBank(A,R=one,doGrid=true){let P=normBall(A,R),V=area(P);
 assert(P.length==2*A.length&&V.cmp(0)>0,"norm polygon");
 for(let i=0;i<P.length;i++){assert(fn(A,P[i]).eq(R),"radius");assert(cross(sub(P[(i+1)%P.length],P[i]),sub(P[(i+2)%P.length],P[(i+1)%P.length])).cmp(0)>0,"strict corners");out.convexityChecks++}
 let J=intF(A,P);assert(J.eq(V.mul(R).mul(2).div(3)),"independent absolute integral");out.normBanks++;out.vertices+=P.length;out.polygonMoments++;
 if(A.length<=3){let t1=add(P[0],P[1]),t2=add(P[1],P[2]);assert(cross(t1,t2).eq(V),"lattice covolume");let W=P.map(p=>inverseBasis(t1,t2,p));
 if(A.length===3){let a=W[1][0],b=W[1][1];assert(a.cmp(new Q(1,2))<0&&b.cmp(new Q(1,2))<0&&a.add(b).cmp(new Q(1,2))>0,"basis hex parameter");out.hexStrictBasisChecks++;
 let doubled=W.map(x=>sc(x,2));for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i||j){let pos=inside(doubled,vec(i,j));assert(pos!==1,"packing integer interior");if((i==1&&j==0)||(i==-1&&j==0)||(i==0&&Math.abs(j)==1)||(i==-j&&Math.abs(i)==1))assert(pos===0,"expected contact");out.integerPackingChecks++}
 }
 out.latticeBanks++;for(let j=0;j<W.length;j++){for(let x of [W[j],sc(add(W[j],W[(j+1)%W.length]),new Q(1,2))]){let o=reduce(W,x);assert(o.hit>=2,"tile boundary touches neighbor");out.latticeGridPoints++;out.boundaryMultiple++}}if(doGrid){for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++){let x=[new Q(i,5),new Q(j,7)],o=reduce(W,x);assert(inside(W,o.r)>=0,"representative");out.latticeGridPoints++;if(o.hit>1)out.boundaryMultiple++}}
 return {P,V,J,t1,t2,W}
 }
 return {P,V,J}
}
for(let k=2;k<=7;k++)for(let rep=0;rep<18;rep++){let A=[];while(A.length<k){let a=vec(rnd(19)-9,rnd(19)-9);if(a.every(x=>x.eq(0))||A.some(b=>cross(a,b).eq(0)))continue;A.push(a)}checkBank(A,new Q(1+rnd(5),1+rnd(4)),k<=3)}
let A=[vec(3,0),vec(0,4),vec(3,4)],special=checkBank(A,q(2));assert(special.V.eq(new Q(1,4))&&special.J.eq(new Q(1,3)),"special hex area/moment");
let square=[vec(new Q(-1,4),new Q(-1,4)),vec(new Q(1,4),new Q(-1,4)),vec(new Q(1,4),new Q(1,4)),vec(new Q(-1,4),new Q(1,4))];let sqV=area(square),sqJ=intF(A,square);
assert(sqV.eq(special.V)&&sqJ.cmp(special.J)>0,"same-volume square worse");
out.special={vertices:special.P.map(key),lattice:[key(special.t1),key(special.t2)],area:special.V.str(),hexMean:special.J.div(special.V).str(),squareMean:sqJ.div(sqV).str(),squareRatio:sqJ.div(special.J).str()};
// Exact modular torus test. Sample uniform finite quotient residues via canonical representatives.
for(let N of [3,5,7,11,13]){let S=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)S.push(reduce(special.W,[new Q(i,N),new Q(j,N)]).r);
 let expected=S.map(neg).map(key).sort().join(";");
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){let shift=[new Q(a,N),new Q(b,N)],got=S.map(s=>neg(reduce(special.W,add(shift,s)).r)).map(key).sort().join(";");assert(got===expected,"torus Haar grid translation");out.torusDitherMultisets++;out.torusDitherValues+=S.length}
}
// Finite B-bit index enumeration for two same-volume shapes, a common conservative resolution.
function cntMod(X,r){let n=0;for(let a=-X;a<=X&&a<-X+3;a++){if((a%3+3)%3===r)return Math.floor((X-a)/3)+1}return n}
for(let b=5;b<=16;b++){let B=2*b,L=q(B),K=2**b;let tau=L.mul(4).div(K).mul(one.add(new Q(1,2**Math.floor(b/2))));
 let X=fl(L.div(tau).mul(3).add(2)),Y=fl(L.div(tau).mul(4).add(new Q(8,3))),hexCount=0;for(let r=0;r<3;r++)hexCount+=cntMod(X,r)*cntMod(Y,r);let rectDim=2*fl(L.div(tau).mul(2).add(1))+1,rectCount=rectDim**2;
 assert(hexCount<2**B && rectCount<2**B,"same fixed-bit code budget");
 out.finiteCodes.push({B,L:L.str(),tau:tau.str(),hexCount,rectCount,capacity:2**B})
}
// True six-dimensional closed navigation stock with three independent active directions.
let u=[vec(1,0),vec(0,1),vec(new Q(3,5),new Q(4,5))],H=2,pts=[];
for(let i=0;i<3;i++){let c=[-H,-H,-H];c[i]=2*H;for(let sign of [1,-1])pts.push([...sc(u[i],sign),...c.map(q),z])}
pts.push([z,z,z,z,z,q(3*H)]);let adj=Array.from({length:6},(_,i)=>[i^1,6]);adj.push([0,1,2,3,4,5]);let dist=(a,b)=>sum(a.map((v,i)=>v.sub(b[i]).pow(2)));
for(let s=0;s<7;s++)for(let t=0;t<7;t++)if(s!==t){assert(adj[s].some(j=>dist(pts[j],pts[t]).cmp(dist(pts[s],pts[t]))<0),"all-pair strict nav");out.strictStationRows++}
for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++){let active=[new Q(i,5),new Q(j,7)],g=[...active,z,z,z,z];for(let s=0;s<6;s++){let t=s;for(let step=0;step<7;step++){let best=t;for(let v of adj[t])if(dist(pts[v],g).cmp(dist(pts[best],g))<0)best=v;if(best===t)break;t=best}
 let sg=dot(u[s>>1],active).cmp(0);assert(t===(sg===0?s:sg>0?(s&~1):(s|1)),"terminal exactly sign");out.terminalControls++}}
console.log(JSON.stringify(out,null,2));
