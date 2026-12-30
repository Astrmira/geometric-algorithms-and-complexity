"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],actualBallPowers:0,closedBoundaryPowers:0,convexSupports:0,nonvertexIncidences:0,fixedAnchorHits:0,pairCodegreeChecks:0,exactDeletionSearches:0,iteratedAnchorHits:0,deepActualTraces:0,conditionalLaws:[],largeIterationMinChecks:0,linearFamilyChecks:0,clearancePowerChecks:0,approximateVarianceChecks:0,approximateNonvertexPositive:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),zero=q(0),one=q(1),z0=v(0,0,0),det=(a,b,c)=>dot(a,cross(b,c));
function comb(I,r){let out=[];function f(k,A0){if(A0.length===r){out.push(A0.slice());return}for(let j=k;j<=I.length-(r-A0.length);j++){A0.push(I[j]);f(j+1,A0);A0.pop()}}f(0,[]);return out}
function weights(V){
 let n=V.length,L=null;
 if(n===2){let [a,b]=V;if(!norm(cross(a,b)).eq(0)||dot(a,b).cmp(0)>=0)return;let i=a.findIndex((x,i)=>!x.eq(b[i])),t=b[i].neg().div(a[i].sub(b[i]));L=[t,one.sub(t)]}
 if(n===3){let [a,b,c]=V,N=cross(sub(b,a),sub(c,a)),d=norm(N);if(d.eq(0)||!dot(a,N).eq(0))return;L=[dot(cross(b,c),N).div(d),dot(cross(c,a),N).div(d),dot(cross(a,b),N).div(d)]}
 if(n===4){let [a,b,c,d]=V,t=sub(b,a),u=sub(c,a),w=sub(d,a),D=det(t,u,w);if(D.eq(0))return;let h=scale(a,q(-1)),x=det(h,u,w).div(D),y=det(t,h,w).div(D),z=det(t,u,h).div(D);L=[one.sub(x).sub(y).sub(z),x,y,z]}
 if(!L||L.some(x=>x.cmp(0)<=0))return;
 A(L.reduce((a,b)=>a.add(b),zero).eq(1)&&norm(V.reduce((a,b,i)=>add(a,scale(b,L[i])),z0)).eq(0),"literal exact convex witness");return L
}
function allW(P,i,maxs=4){
 let J=range(P.length).filter(j=>j!==i),D=P.map(x=>sub(x,P[i])),W=[];
 for(let s=2;s<=maxs;s++)for(let I of comb(J,s)){let V=I.map(j=>D[j]),L=weights(V);if(!L)continue;let vv=L.reduce((a,b,j)=>a.add(b.mul(norm(V[j]))),zero);W.push({I,L,v:vv});result.convexSupports++}
 W.sort((a,b)=>a.v.cmp(b.v)||a.I.join(",").localeCompare(b.I.join(",")));return W
}
function power(x,B){return B.R2.sub(norm(sub(x,B.c)))}
function hit(x,B){return B.closed?x.cmp(0)>=0:x.cmp(0)>0}
function traces(P,centers,extra=[]){
 let Q0=extra.slice();for(let c of centers){let D=P.map(x=>norm(sub(x,c))).sort((a,b)=>a.cmp(b));for(let j=0;j<D.length;j++)for(let closed of [false,true]){let R2=closed?D[j]:j+1<D.length?D[j].add(D[j+1]).div(2):D[j].add(one);if(R2.cmp(0)>0)Q0.push({c,R2,closed})}}
 let T=[],seen=new Set();for(let B of Q0){let f=P.map(x=>power(x,B)),I=range(P.length).filter(i=>hit(f[i],B)),ky=I.join(",");result.actualBallPowers+=P.length;if(B.closed)result.closedBoundaryPowers+=f.filter(x=>x.eq(0)).length;if(I.length===0||seen.has(ky))continue;seen.add(ky);T.push({B,f,I,H:new Set(I)})}
 return T
}
function identity(w,t,i){let avg=w.L.reduce((a,b,k)=>a.add(b.mul(t.f[w.I[k]])),zero);A(avg.eq(t.f[i].sub(w.v)),"literal weighted power variance");return avg}
function iterW(W,L){let used=new Set(),S=[];for(let j=0;j<L;j++){let w=W.find(w=>w.I.every(i=>!used.has(i)));if(!w)break;S.push(w);for(let i of w.I)used.add(i)}return S}
function exactDepth(W,H,i){let A0=[...H].filter(j=>j!==i),V=W.filter(w=>w.I.every(j=>H.has(j)));if(!V.length)return 0;
 for(let m=1;m<=A0.length;m++)for(let U of comb(A0,m)){let D=new Set(U);if(V.every(w=>w.I.some(i=>D.has(i)))){result.exactDeletionSearches++;return m}}
 throw Error("all deletion");
}
function run(kind,P){
 let W=P.map((_,i)=>allW(P,i)),T=traces(P,[z0,v(1,0,0),v(-1,1,0),v(q(1,3),q(-1,4),q(1,5)),v(0,0,2)]),pairs=new Map(),occ=Array(P.length).fill(0),non=0;
 for(let t of T){
  for(let i=0;i<t.I.length;i++)for(let j=i+1;j<t.I.length;j++){let ky=t.I[i]+","+t.I[j];pairs.set(ky,(pairs.get(ky)||0)+1);result.pairCodegreeChecks++}
  for(let i of t.I){let w=W[i].find(z=>z.I.every(j=>t.H.has(j)));if(!w)continue;non++;occ[i]++;result.nonvertexIncidences++;let min=W[i][0];A(min&&min.v.cmp(w.v)<=0,"fixed global min variance");identity(w,t,i);identity(min,t,i);A(min.I.some(j=>t.H.has(j)),"actual fixed anchor hit");result.fixedAnchorHits++}
 }
 let lam=Math.max(0,...pairs.values());A(non<=4*lam*P.length&&occ.every(x=>x<=4*lam),"actual low codegree incidence bound");
 for(let t of T.filter((_,i)=>i%9===0))for(let i of t.I){let dep=exactDepth(W[i],t.H,i);for(let L=1;4*(L-1)+1<=dep;L++){
  let S=iterW(W[i],L);A(S.length===L,"robust trace guarantees all iterated supports feasible");for(let a of S){A(a.I.some(j=>t.H.has(j)),"actual depth robust trace hits iterated anchor");result.iteratedAnchorHits++}
 }}
 result.banks.push({kind,sites:P.length,traces:T.length,lambda:lam,nonvertices:non,maxPerLabel:Math.max(...occ)});
}
let P=[z0,e0,e1,e2,v(-1,0,0),v(0,-1,0),v(0,0,-1)];for(let i of [-1,1])for(let j of [-1,1])for(let k of [-1,1])P.push(v(i,j,k));
run("solid15",P);
let P2=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)P2.push(v(i,j,0));P2.push(v(0,0,1),v(0,0,-1),v(2,2,2));run("plane-plus-off",P2);
// Larger central antipodal stock for iterated supports and actual conditional-overlap probability.
let C=[z0],pairs=[];for(let j=1;j<=12;j++){let t=q(j,31),d=one.add(t.pow(2)),u=v(one.sub(t.pow(2)).div(d),t.mul(2).div(d),0),I=[];for(let sign of [-1,1]){I.push(C.length);C.push(scale(u,q(sign*j)))}pairs.push(I)}
let WC=allW(C,0,3),T=traces(C,[z0,v(1,0,0),v(-2,1,0),v(0,0,5),v(2,-1,0)]);
for(let L of [1,2,3]){
 let required=4*(L-1)+1,S=iterW(WC,L),G=new Set(S.flatMap(w=>w.I));
 A(S.length===L&&G.size===S.reduce((a,w)=>a+w.I.length,0)&&G.size<=4*L,"fixed disjoint anchor bank");
 let E=T.filter(t=>t.H.has(0)&&pairs.filter(I=>I.every(i=>t.H.has(i))).length>=required);
 // Each intact antipodal pair is a separate exact convex witness; removing fewer than its count cannot destroy all.
 for(let t of E){for(let w of S){A(w.I.some(i=>t.H.has(i)),"actual deep antipodal trace hits each fixed iterated support");result.iteratedAnchorHits++}result.deepActualTraces++}
 A(E.length>0,"nonempty deep trace controls");let n=E.length,c=Array.from(G).map(i=>E.filter(t=>t.H.has(i)).length);
 let sum=c.reduce((a,b)=>a+b,0),sum2=c.reduce((a,b)=>a+b*b,0);A(sum>=L*n&&sum2*G.size>=sum*sum,"exact conditional Cauchy incidence inequality");
 let total=0,max0=0;
 let thresh=Math.max(1,Math.floor(L/8));
 for(let A0 of E){let s=0;for(let B0 of E){let z=[...G].filter(i=>A0.H.has(i)&&B0.H.has(i)).length;total+=z;if(z>=thresh)s++}max0=Math.max(max0,s)}
 A(total===sum2&&4*total>=L*n*n&&max0>0,"exact conditional overlap expectation and witness member");
 result.conditionalLaws.push({L,deepRequired:required,conditionalTraces:n,anchorBank:G.size,overlapNumerator:total,overlapDenominator:n*n,threshold:thresh,maxConditionalNeighbors:max0})
}

 // Literal low-codegree line family, each interval has three nonvertex hits.
 let lineP=range(17).map(i=>v(i,0,0)),lineT=[];for(let i=0;i<4;i++){let a=4*i,b=a+4,B={c:v(a+2,0,0),R2:q(17,4),closed:false},I=range(17).filter(j=>hit(power(lineP[j],B),B));
 A(I.join(",")===range(5).map(j=>a+j).join(","),"actual linear-family 5-point ball");lineT.push(I);
 for(let j=1;j<4;j++){let p=a+j;A(I.includes(p-1)&&I.includes(p+1),"literal line interior anchor");result.linearFamilyChecks++}
 }
 for(let i=0;i<lineT.length;i++)for(let j=i+1;j<lineT.length;j++)A(lineT[i].filter(x=>lineT[j].includes(x)).length<=1,"literal co-degree one nonvertex family");
 // Large L well inside the nontrivial overlap-law threshold range; each support is exactly a lowest-radius opposite pair.
 let large=[z0],LP=[];for(let j=1;j<=84;j++){let t=q(j,197),d0=one.add(t.pow(2)),u=v(one.sub(t.pow(2)).div(d0),t.mul(2).div(d0),0),I=[];for(let sg of [-1,1]){I.push(large.length);large.push(scale(u,q(j*sg)))}LP.push(I)}
 let LT=[];for(let c of [z0,v(1,0,0),v(-2,1,0)])for(let R of [62,65,70,74,78,80,84,88]){let B={c,R2:q(R*R).add(q(1,100)),closed:false},I=range(large.length).filter(i=>hit(power(large[i],B),B));LT.push({B,I,H:new Set(I)})}
 for(let L of [16,20]){
  let S=LP.slice(0,L),G=new Set(S.flat()),used=new Set();for(let j=0;j<S.length;j++){
   let [a,b]=S[j],mv=norm(large[a]);A(vecEq(scale(add(large[a],large[b]),q(1,2)),z0)&&norm(large[b]).eq(mv),"literal large iterated opposite support");
   A(range(large.length).filter(i=>i!==0&&!used.has(i)).every(i=>norm(large[i]).cmp(mv)>=0),"exact global variance minimum amongst remaining stock");used.add(a);used.add(b);result.largeIterationMinChecks++;
  }
  let required=4*(L-1)+1,E=LT.filter(t=>t.H.has(0)&&LP.filter(I=>I.every(i=>t.H.has(i))).length>=required);
  for(let t of E)for(let I of S){A(I.some(i=>t.H.has(i)),"actual high deletion-depth trace hits each iterated minimum support");result.iteratedAnchorHits++}
  let n=E.length,c=[...G].map(i=>E.filter(t=>t.H.has(i)).length),sum=c.reduce((a,b)=>a+b,0),sum2=c.reduce((a,b)=>a+b*b,0),thresh=Math.floor(L/8),max0=0,total=0;
  A(n>0&&thresh>=2&&sum>=L*n&&sum2*G.size>=sum*sum,"nontrivial large L conditional inequality");
  for(let A0 of E){let s0=0;for(let B0 of E){let z=[...G].filter(i=>A0.H.has(i)&&B0.H.has(i)).length;total+=z;if(z>=thresh)s0++}max0=Math.max(max0,s0)}
  A(total===sum2&&32*max0>=n,"actual large L conditional member overlap probability >=1/32");
  result.conditionalLaws.push({L,deepRequired:required,conditionalTraces:n,anchorBank:G.size,overlapNumerator:total,overlapDenominator:n*n,threshold:thresh,maxConditionalNeighbors:max0})
 }
// Actual clearance-positive approximate hull but nonvertex=false; fixed minimum anchors hit alternately.
let d=q(1,100),eta=q(1,20),R=q(29,10),Qp=[z0,v(-1,d,0),v(1,d,0),v(0,-2,d),v(0,2,d),v(0,8,0)];
let Mnorm=norm(Qp[1]);A(Qp.slice(1).every(x=>norm(x).cmp(Mnorm)>=0)&&norm(scale(add(Qp[1],Qp[2]),q(1,2))).eq(d.pow(2)),"explicit true approximate min variance support");
for(let sg of [-1,1]){
 let B={c:v(2*sg,0,0),R2:R.pow(2),closed:false},I=[],miss=[];
 for(let i=0;i<Qp.length;i++){let D=norm(sub(Qp[i],B.c));let h=D.cmp(B.R2)<0;A(h?D.cmp(R.sub(eta).pow(2))<=0:D.cmp(R.add(eta).pow(2))>=0,"literal real Euclidean clearance >=eta");if(h)I.push(i);else miss.push(i);result.clearancePowerChecks++}
 A(I.join(",")===(sg===1?"0,2,3,4":"0,1,3,4"),"literal actual approximate near-vertex trace");
 // Any exact convex combination representing 0 would have to give x-shifted anchor zero weight, then remaining z>0.
 let exact=allW(Qp,0).filter(w=>w.I.every(i=>I.includes(i)));A(exact.length===0,"p exact vertex but delta-close to other hit hull");
 let y1=scale(add(Qp[3],Qp[4]),q(1,2)),y0=scale(add(Qp[1],Qp[2]),q(1,2));A(norm(y1).eq(d.pow(2))&&norm(y0).eq(d.pow(2))&&d.mul(2).cmp(eta)<0,"true approximate hull distances relative to clearance");
 let F0=power(z0,B),own=power(Qp[3],B).add(power(Qp[4],B)).div(2),fix=power(Qp[1],B).add(power(Qp[2],B)).div(2);
 A(own.eq(F0.add(dot(B.c,y1).mul(2)).sub(norm(Qp[3])))&&fix.eq(F0.add(dot(B.c,y0).mul(2)).sub(Mnorm)),"actual approximate power identity including barycenter term");
 A(I.filter(i=>i===1||i===2).length===1,"actual approximate anchor must hit but need not hit all");result.approximateVarianceChecks++;result.approximateNonvertexPositive++;
}
text(JSON.stringify(result,null,2));
