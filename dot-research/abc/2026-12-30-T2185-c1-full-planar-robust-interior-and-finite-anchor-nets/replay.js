"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={baseStocks:[],physicalBanks:0,actualBallPowers:0,actualPlanarBalls:0,planeSectionPowers:0,convexWitnesses:0,convexWitnessIdentities:0,robustDeletionTests:0,robustLabels:0,robustOwnerChecks:0,nonrobustLabels:0,firstAnchorChecks:0,secondAnchorChecks:0,anchorInteriorLabels:0,anchorNotRobust:0,robustNotAnchor:0,candidatePlaneChecks:0,anchoredPlaneBudget:0,closedBoundaryPowers:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1);
const frames=[[e0,e1,e2],[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],[v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3)),v(q(-2,3),q(2,3),q(-1,3))]];
const lin=(F,x)=>F.reduce((a,U,i)=>add(a,scale(U,x[i])),v(0,0,0));
const det=(a,b,c)=>dot(a,cross(b,c)),power=(x,c,R2)=>R2.sub(norm(sub(x,c))),one=q(1),zero=q(0);
function comb(I,r){let out=[];function f(k,A){if(A.length===r){out.push(A.slice());return}for(let j=k;j<=I.length-(r-A.length);j++){A.push(I[j]);f(j+1,A);A.pop()}}f(0,[]);return out}
function weights(V){
 let n=V.length,L=null;
 if(n===2){let [a,b]=V;if(!norm(cross(a,b)).eq(0)||dot(a,b).cmp(0)>=0)return;let i=a.findIndex((x,i)=>!x.eq(b[i]));let t=b[i].neg().div(a[i].sub(b[i]));L=[t,one.sub(t)]}
 if(n===3){let [a,b,c]=V,N=cross(sub(b,a),sub(c,a)),d=norm(N);if(d.eq(0)||!dot(a,N).eq(0))return;L=[dot(cross(b,c),N).div(d),dot(cross(c,a),N).div(d),dot(cross(a,b),N).div(d)]}
 if(n===4){let [a,b,c,d]=V,t=sub(b,a),u=sub(c,a),w=sub(d,a),D=det(t,u,w);if(D.eq(0))return;let h=scale(a,q(-1)),x=det(h,u,w).div(D),y=det(t,h,w).div(D),z=det(t,u,h).div(D);L=[one.sub(x).sub(y).sub(z),x,y,z]}
 if(!L||L.some(x=>x.cmp(0)<=0))return;
 A(L.reduce((a,b)=>a.add(b),zero).eq(1)&&norm(V.reduce((a,b,i)=>add(a,scale(b,L[i])),v(0,0,0))).eq(0),"literal convex barycentric witness");return L;
}
function allW(P,i){
 let J=range(P.length).filter(j=>j!==i),D=P.map(x=>sub(x,P[i])),W=[];
 for(let s of [2,3,4])for(let I of comb(J,s)){let V=I.map(j=>D[j]),L=weights(V);if(!L)continue;let variance=L.reduce((a,b,j)=>a.add(b.mul(norm(V[j]))),zero);W.push({I,L,variance});result.convexWitnesses++}
 W.sort((a,b)=>a.variance.cmp(b.variance)||a.I.length-b.I.length||a.I.join(",").localeCompare(b.I.join(",")));return W;
}
function bank(kind){
 let P=[],addp=x=>{if(!P.some(y=>vecEq(y,x)))P.push(x)};
 if(kind==="two-planes"){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)addp(v(i,j,0));for(let z=1;z<=2;z++)for(let x=-1;x<=1;x++)addp(v(x,0,z));addp(v(0,0,3))}
 if(kind==="weak-anchor"){for(let x of [v(0,0,0),v(-1,0,0),v(1,1,0),v(1,-1,0),v(1,2,0),v(1,-2,0),v(0,0,10)])addp(x)}
 if(kind==="triangle-negative"){for(let x of [v(0,0,0),v(-1,0,0),v(1,1,0),v(1,-1,0),v(0,0,10)])addp(x)}
 let Q=[];
 if(kind==="two-planes"){
   for(let x of [-1,0,1])for(let y of [-1,0,1])for(let R of [q(1),q(2),q(21,10),q(5)])for(let closed of [false,true])Q.push({c:v(x,y,-100),R2:R.add(q(10000)),n:e2,H:"xy",closed});
   for(let x of [-1,0,1])for(let z of [1,2,3])for(let closed of [false,true])Q.push({c:v(x,0,z),R2:q(z*z).add(q(1,100)),n:e1,H:"xz",closed});
 }else Q.push({c:v(0,0,-100),R2:q(10006),n:e2,H:"xy",closed:false});
 let W=P.map((_,i)=>allW(P,i)),S=W.map(w=>w[0]),SS=S.map((s,i)=>{let m=new Map();if(s)for(let j of s.I){let u=sub(P[j],P[i]);m.set(j,W[i].find(w=>w.I.every(z=>!norm(cross(sub(P[z],P[i]),u)).eq(0))))}return m});
 let owner=new Map(),planeOwners=Array.from({length:P.length},()=>new Set());
 for(let i=0;i<P.length;i++){
  let cp=[];if(S[i])for(let j of S[i].I){let w=SS[i].get(j);if(w)for(let z of w.I){let n=cross(sub(P[j],P[i]),sub(P[z],P[i]));A(!norm(n).eq(0),"genuine candidate plane");if(!cp.some(m=>norm(cross(m,n)).eq(0)))cp.push(n);result.candidatePlaneChecks++}}
  A(cp.length<=16,"candidate plane budget per p");planeOwners[i]=cp;result.anchoredPlaneBudget+=cp.length;
 }
 let counts={kind,sites:P.length,queries:Q.length,robust:0,anchor:0,anchorNotRobust:0};
 const closure=(W,H,ok)=>W.find(w=>w.I.every(j=>H.has(j)&&ok(j)));
 for(let F of frames)for(let scale0 of [q(1),dyad(100),q(1n<<100n)]){
  let t=scale(v(q(13,17),q(-5,11),q(19,23)),scale0),X=P.map(x=>add(t,scale(lin(F,x),scale0)));
  for(let B0 of Q){
   let c=add(t,scale(lin(F,B0.c),scale0)),R2=B0.R2.mul(scale0.pow(2)),F0=P.map(x=>power(x,B0.c,B0.R2)),FP=X.map(x=>power(x,c,R2));
   for(let i=0;i<P.length;i++){A(FP[i].eq(F0[i].mul(scale0.pow(2))),"physical exact ball power");result.actualBallPowers++;if(FP[i].eq(0))result.closedBoundaryPowers++}
   let H=new Set(range(P.length).filter(i=>B0.closed?FP[i].cmp(0)>=0:FP[i].cmp(0)>0)),Hlist=[...H];
   for(let i of H)A(dot(P[i],B0.n).eq(0),"literal full planar trace");
   // Plane-section power equals actual 3D original power.
   const h=dot(B0.c,B0.n),center=sub(B0.c,scale(B0.n,h)),section=B0.R2.sub(h.pow(2));
   for(let i=0;i<P.length;i++)if(dot(P[i],B0.n).eq(0)){A(F0[i].eq(section.sub(norm(sub(P[i],center)))),"literal planar disk restriction");result.planeSectionPowers++}
   let rank2=false;if(Hlist.length>=3){let u=sub(P[Hlist[1]],P[Hlist[0]]);rank2=Hlist.slice(2).some(i=>!norm(cross(sub(P[i],P[Hlist[0]]),u)).eq(0))}
   if(!rank2)continue;result.actualPlanarBalls++;
   function verify(w,i){
    let avg=w.L.reduce((a,b,k)=>a.add(b.mul(FP[w.I[k]])),zero),variance=w.variance.mul(scale0.pow(2));
    A(avg.eq(FP[i].sub(variance)),"literal physical weighted variance identity");
    A(w.L.every((l,j)=>l.cmp(0)>0)&&w.I.every(j=>H.has(j)),"witness actual hits");
    A(B0.closed?FP[i].cmp(variance)>=0:FP[i].cmp(variance)>0,"hit convex witness variance threshold");
    result.convexWitnessIdentities++;
   }
   for(let i of H){
    let witness=closure(W[i],H,()=>true),robust=!!witness;
    if(witness)verify(witness,i);
    let dirs=[];
    for(let j of H)if(j!==i){let u=sub(P[j],P[i]);if(!dirs.some(y=>norm(cross(u,y)).eq(0)))dirs.push(u)}
    for(let u of dirs){
     let w=closure(W[i],H,j=>!norm(cross(sub(P[j],P[i]),u)).eq(0));
     if(!w)robust=false;else verify(w,i);result.robustDeletionTests++;
    }
    if(robust){result.robustLabels++;counts.robust++;if(owner.has(i))A(owner.get(i)===B0.H,"unique robust plane owner");else owner.set(i,B0.H);result.robustOwnerChecks++}else result.nonrobustLabels++;
    let anchored=false;
    if(witness){
     A(S[i]&&S[i].variance.cmp(witness.variance)<=0&&S[i].I.some(j=>H.has(j)),"fixed global minimum support cannot be all outside");result.firstAnchorChecks++;
     for(let j of S[i].I)if(H.has(j)){
      let u=sub(P[j],P[i]),w=closure(W[i],H,z=>!norm(cross(sub(P[z],P[i]),u)).eq(0));
      if(!w)continue;verify(w,i);let s2=SS[i].get(j);
      A(s2&&s2.variance.cmp(w.variance)<=0&&s2.I.some(z=>H.has(z)),"fixed second minimum support cannot be all outside");result.secondAnchorChecks++;
      for(let z of s2.I)if(H.has(z)){let n=cross(u,sub(P[z],P[i]));A(!norm(n).eq(0)&&norm(cross(n,B0.n)).eq(0),"true noncollinear candidate spans actual plane");A(planeOwners[i].some(n0=>norm(cross(n0,B0.n)).eq(0)),"candidate assigned actual plane")}
      anchored=true;
     }
    }
    if(anchored){counts.anchor++;result.anchorInteriorLabels++;if(!robust){counts.anchorNotRobust++;result.anchorNotRobust++}}
    if(robust&&!anchored)result.robustNotAnchor++;A(!robust||anchored,"robust implies anchor-interior");
   }
  }
  result.physicalBanks++;
 }
 if(kind==="weak-anchor"){A(counts.robust===0&&counts.anchorNotRobust===9,"physical strict anchor-only positive control")}
 if(kind==="triangle-negative"){A(counts.robust===0&&counts.anchor===0,"triangle interior not robust or anchor")}
 result.baseStocks.push(counts);
}
for(let kind of ["two-planes","weak-anchor","triangle-negative"])bank(kind);
text(JSON.stringify(result,null,2));
