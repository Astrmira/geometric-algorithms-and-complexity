"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={stockSites:0,candidates:0,physicalBanks:0,originalPowerIdentities:0,originalBoundaryPowers:0,anchorHitChecks:0,actualFullCirclePowers:0,circularOrderChecks:0,uniqueTraces:[],lineOwnerChecks:0,exteriorExclusiveOwnerChecks:0,intervalComponentChecks:0,exteriorTwoComponents:0,integerNetChecks:0,netTraceChecks:0,nestedChecks:0,weightedNetChecks:0,weightedTraceChecks:0,spherePhysicalQueries:0,sphereCarrierChecks:0,sphereRobustWitnesses:0,sphereAnchorWitnesses:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),z0=v(0,0,0),one=q(1),zero=q(0);
const frames=[[e0,e1,e2],[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],[v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3)),v(q(-2,3),q(2,3),q(-1,3))]];
const lin=(F,x)=>F.reduce((a,U,i)=>add(a,scale(U,x[i])),z0),inv=x=>scale(x,one.div(norm(x))),power=(x,c,R2)=>R2.sub(norm(sub(x,c))),key=x=>x.map(a=>a.str()).join("|");
function hit(f,type,closed){let s=f.cmp(0);return type==="out"?closed?s<=0:s<0:closed?s>=0:s>0}
function transform(B,Y,S,F,o){
 if(B.type==="aff"){let n=lin(F,B.n),b=B.b.mul(S),c=scale(n,one.div(b.mul(2))),R2=norm(c);return {c:add(o,c),R2,n,b,delta:zero}}
 let c=scale(lin(F,B.c),S),R2=B.R2.mul(S.pow(2)),delta=norm(c).sub(R2),cc=scale(c,one.div(delta));return {c:add(o,cc),R2:R2.div(delta.pow(2)),delta,cY:c,rY:R2};
}
function originalCheck(B,P,Y,X,S,F,o){
 const od=transform(B,Y,S,F,o);let I=[];
 for(let i=0;i<Y.length;i++){
  let f=B.type==="aff"?dot(Y[i],od.n).sub(od.b):power(Y[i],od.cY,od.rY),g=B.type==="aff"?f.div(od.b.mul(norm(Y[i]))):f.div(od.delta.mul(norm(Y[i]))),actual=power(X[i],od.c,od.R2);
  A(g.eq(actual),"exact inversion original-ball power");
  A(hit(f,B.type,B.closed)===hit(actual,"in",B.closed),"actual original membership equals transformed");
  if(hit(actual,"in",B.closed))I.push(i);result.originalPowerIdentities++;if(actual.eq(0))result.originalBoundaryPowers++;
 }
 let op=power(o,od.c,od.R2),expected=B.type==="out"||B.type==="aff"&&B.closed;
 A(hit(op,"in",B.closed)===expected,"actual common-anchor original membership");result.anchorHitChecks++;
 return I;
}
let P=[],ids=new Map();function ins(x){let k=key(x);if(!ids.has(k)){ids.set(k,P.length);P.push(x)}return ids.get(k)}
let lines=[[],[],[]];for(let x=-8;x<=8;x++)lines[0].push(ins(v(x,1,1)));for(let y of [q(1,4),q(1,2),q(3,4),q(1),q(2),q(3),q(4)])lines[1].push(ins(v(0,y,1)));for(let z of [q(1),q(6,5),q(7,5),q(8,5),q(9,5),q(2)])lines[2].push(ins(v(0,1,z)));
result.stockSites=P.length;
let candidates=[];
function addB(B){
 if(B.type!=="aff"){if(B.R2.cmp(0)<=0)return;let D=norm(B.c).sub(B.R2);if(B.type==="in"?D.cmp(0)<=0:D.cmp(0)>=0)return}
 else if(B.b.cmp(0)<=0)return;
 candidates.push(B);
}
for(let j=0;j<3;j++)for(let l=0;l<lines[j].length;l++)for(let h=l;h<lines[j].length;h++){
 let a=P[lines[j][l]],b=P[lines[j][h]],mid=scale(add(a,b),q(1,2)),r2=norm(sub(a,b)).div(4);
 for(let closed of [false,true])addB({type:"in",c:mid,R2:closed&&r2.cmp(0)>0?r2:r2.add(q(1,100000)),closed});
}
for(let c of [z0,v(0,0,1),v(0,q(1,2),1),v(0,1,0),v(1,0,0),v(-1,0,0),v(0,-4,1),v(0,-1,-1),v(q(1,3),q(-1,5),q(2,7))]){
 let D=P.map(x=>norm(sub(x,c))).sort((a,b)=>a.cmp(b));
 for(let j=0;j<D.length;j++)for(let closed of [false,true])addB({type:"out",c,R2:closed?D[j]:j>0?D[j].add(D[j-1]).div(2):D[j].div(2),closed});
}
for(let n of [e0,v(-1,0,0),e1,e2,v(1,1,0),v(1,-1,1),v(-1,1,1)]){
 let D=P.map(x=>dot(x,n)).sort((a,b)=>a.cmp(b));for(let j=0;j<D.length;j++)for(let closed of [false,true])addB({type:"aff",n,b:closed?D[j]:j>0?D[j].add(D[j-1]).div(2):D[j].div(2),closed});
}
result.candidates=candidates.length;
function lineOf(I){
 if(I.length<2)return null;
 let p=P[I[0]],u=sub(P[I[1]],p);if(norm(cross(p,u)).eq(0))return null;
 if(I.some(i=>!norm(cross(sub(P[i],p),u)).eq(0)))return null;
 let all=range(P.length).filter(i=>norm(cross(sub(P[i],p),u)).eq(0)),ordered=all.slice().sort((i,j)=>dot(P[i],u).cmp(dot(P[j],u)));
 return {key:all.join(","),all,ordered,u,p};
}
let unique=new Map();
for(let B of candidates){
 let I=range(P.length).filter(i=>hit(B.type==="aff"?dot(P[i],B.n).sub(B.b):power(P[i],B.c,B.R2),B.type,B.closed));
 let l=lineOf(I);if(!l||I.length<3)continue;let ky=B.type+":"+I.join(",");if(!unique.has(ky))unique.set(ky,{B,I,l});
}
let Tr=[...unique.values()],owners={in:new Map(),out:new Map(),aff:new Map()},G={in:new Map(),out:new Map(),aff:new Map()};
for(let T of Tr){
 let {B,I,l}=T,Tset=new Set(I),ordered=l.ordered.filter(i=>Tset.has(i));
 for(let i of ordered.slice(1,-1)){let O=owners[B.type];if(O.has(i))A(O.get(i)===l.key,"literal interior owner per type");else O.set(i,l.key);if(!G[B.type].has(l.key))G[B.type].set(l.key,new Set());G[B.type].get(l.key).add(i);result.lineOwnerChecks++}
}
for(let type of ["in","out","aff"]){
 let T0=Tr.filter(t=>t.B.type===type);
 for(let T of T0){
  let g=G[type].get(T.l.key)||new Set(),O=T.l.ordered.filter(i=>g.has(i)),S=new Set(T.I),r=0,on=false;
  for(let i of O){let j=S.has(i);if(j&&!on)r++;on=j}
  A(r<=(type==="out"?2:1),"actual eligible interval component bound");result.intervalComponentChecks++;if(type==="out"&&r===2)result.exteriorTwoComponents++;
  if(type!=="in")for(let i of T.I){if(owners[type].has(i)){A(owners[type].get(i)===T.l.key,"strong exterior/affine interior exclusive hit owner");result.exteriorExclusiveOwnerChecks++}}
 }
 result.uniqueTraces.push({type,traces:T0.length,owners:owners[type].size,lines:G[type].size})
}
A(result.exteriorTwoComponents>0&&result.uniqueTraces.every(t=>t.traces>0),"nontrivial all three types and two components");
function circularOrder(Y,X,I,o){
 let p=Y[I[0]],u=sub(Y[I[1]],p),b=sub(p,scale(u,dot(p,u).div(norm(u)))),a=scale(b,one.div(norm(b).mul(2))),N=cross(b,u),r2=norm(a),U=scale(a,q(-1)),V=cross(N,U);
 for(let i of I){let xi=sub(X[i],o);A(dot(xi,N).eq(0)&&norm(sub(xi,a)).eq(r2)&&dot(Y[i],a).mul(2).eq(1),"actual original circle through anchor");result.actualFullCirclePowers++}
 A(norm(sub(z0,a)).eq(r2),"literal common anchor on circle");
 function ang(i){let v0=sub(sub(X[i],o),a);return [dot(v0,U),dot(v0,V)]}
 function half(A){return A[1].cmp(0)>0||A[1].eq(0)&&A[0].cmp(0)>=0?0:1}
 let O=I.slice().sort((i,j)=>{let U0=ang(i),V0=ang(j);if(half(U0)!==half(V0))return half(U0)-half(V0);return -U0[0].mul(V0[1]).sub(U0[1].mul(V0[0])).cmp(0)});
 let L=I.slice().sort((i,j)=>dot(Y[i],u).cmp(dot(Y[j],u)));A(O.join(",")===L.join(",")||O.reverse().join(",")===L.join(","),"exact circle angular order cut at anchor is transformed linear order");result.circularOrderChecks++;
}
for(let F of frames)for(let S of [q(1),dyad(60),q(1n<<60n)]){
 let o=scale(v(q(13,17),q(-7,11),q(19,23)),one.div(S)),Y=P.map(x=>scale(lin(F,x),S)),X=Y.map(y=>add(o,inv(y)));
 for(let B of candidates){let I=originalCheck(B,P,Y,X,S,F,o);let ref=range(P.length).filter(i=>hit(B.type==="aff"?dot(P[i],B.n).sub(B.b):power(P[i],B.c,B.R2),B.type,B.closed));A(I.join(",")===ref.join(","),"physical full original trace unchanged by similarity");}
 for(let T of Tr)circularOrder(Y,X,T.I,o);
 result.physicalBanks++;
}
let N=P.length,prev=null;
function orderedG(type,ky){let l=Tr.find(t=>t.B.type===type&&t.l.key===ky).l,g=G[type].get(ky);return l.ordered.filter(i=>g.has(i))}
for(let k=1;k<=N;k++){
 let net=new Set(),nested=new Set();
 if(k<=2)for(let i=0;i<N;i++){net.add(i);nested.add(i)}else for(let type of ["in","out","aff"]){
  let t=type==="out"?Math.ceil((k-2)/2):k-2,d=1;while(2*d<=t)d*=2;
  for(let ky of G[type].keys())orderedG(type,ky).forEach((i,j)=>{if((j+1)%t===0)net.add(i);if((j+1)%d===0)nested.add(i)})
 }
 A(net.size*k<=12*N&&nested.size*k<=24*N,"integer shared bound");if(prev){A([...nested].every(i=>prev.has(i)),"nested shared net");result.nestedChecks++}prev=nested;
 for(let T of Tr)if(T.I.length>=k){A(T.I.some(i=>net.has(i))&&T.I.some(i=>nested.has(i)),"actual all-three-family integer net");result.netTraceChecks++}result.integerNetChecks++;
}
for(let w of [P.map((_,i)=>(i*7+3)%11),P.map((_,i)=>i%8===0?41:1)]){
 let W=w.reduce((a,b)=>a+b,0);
 for(let r=1;r<=W;r++){
  let net=new Set();for(let i=0;i<N;i++)if(4*w[i]>=r)net.add(i);
  for(let type of ["in","out","aff"])for(let ky of G[type].keys()){let a=0,t=type==="out"?4:2;for(let i of orderedG(type,ky)){a+=w[i];if(t*a>=r){net.add(i);a=0}}}
  A(net.size*r<=12*W,"weighted shared mark count");
  for(let T of Tr)if(T.I.reduce((a,i)=>a+w[i],0)>=r){A(T.I.some(i=>net.has(i)),"weighted actual all-family net");result.weightedTraceChecks++}result.weightedNetChecks++;
 }
}
// True spherical carriers after inversion, including robust center and two-stage anchor supports.
let Qstock=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)Qstock.push(v(i,j,1));Qstock.push(v(0,0,q(1,4)),v(q(1,4),0,q(1,4)));
let sphereQueries=[
 {type:"in",c:v(0,0,101),R2:q(10003),closed:false},
 {type:"out",c:v(0,0,-100),R2:q(201,2).pow(2),closed:false},
 {type:"aff",n:e2,b:q(1,2),closed:false}
];
for(let F of frames)for(let S of [q(1),dyad(60),q(1n<<60n)]){
 let o=v(q(13,17),q(2,7),q(-5,11)),Y=Qstock.map(x=>scale(lin(F,x),S)),X=Y.map(y=>add(o,inv(y))),a=scale(F[2],one.div(S.mul(2))),p=Y[4];
 for(let B of sphereQueries){
  let I=originalCheck(B,Qstock,Y,X,S,F,o);A(I.join(",")==="0,1,2,3,4,5,6,7,8","actual full spherical original trace");
  for(let i of I){A(norm(sub(sub(X[i],o),a)).eq(norm(a)),"literal spherical carrier through o");result.sphereCarrierChecks++}
  const od=transform(B,Y,S,F,o);
  const f=i=>B.type==="aff"?dot(Y[i],od.n).sub(od.b):power(Y[i],od.cY,od.rY);
  for(let j of I)if(j!==4){
   let u=sub(Y[j],p),A0=[1,7],A1=[3,5];let pair=norm(cross(sub(Y[A0[0]],p),u)).eq(0)?A1:A0;
   A(pair.every(i=>!norm(cross(sub(Y[i],p),u)).eq(0))&&vecEq(scale(add(Y[pair[0]],Y[pair[1]]),q(1,2)),p),"robust center after every line deletion");
   A(pair.every(i=>hit(f(i),B.type,B.closed)),"actual robust witness hits");result.sphereRobustWitnesses++;
  }
  // The center's all-stock convex witnesses only use z=1 points, all off-plane sites lie strictly below.
  let first=B.type==="out"?[0,8]:[1,7],second=B.type==="out"?[2,6]:[3,5],vv=B.type==="out"?q(2):q(1);
  for(let pair of [first,second]){
   A(vecEq(scale(add(Y[pair[0]],Y[pair[1]]),q(1,2)),p)&&norm(sub(Y[pair[0]],p)).eq(vv.mul(S.pow(2))),"explicit exact extremal anchor supports");
   A(pair.every(i=>hit(f(i),B.type,B.closed)),"true anchored sphere hits");result.sphereAnchorWitnesses++;
  }
  A(!norm(cross(sub(Y[first[0]],p),sub(Y[second[0]],p))).eq(0),"second anchor avoids first line");result.spherePhysicalQueries++;
 }
}
text(JSON.stringify(result,null,2));
