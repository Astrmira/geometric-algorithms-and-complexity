"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));
function ceilLog2(x){assert(x.cmp(0)>0,"positive log argument");let b=Math.max(0,x.a.toString(2).length-x.b.toString(2).length);while(x.cmp(q(1n<<B(b)))>0)b++;return b}
let rowsChecked=0,ellipseSigns=0,sphericalSigns=0,zResidualChecks=0,marginUpperChecks=0,weightedBudgets=0,weightedThresholds=0,weightedHeavyQueries=0,weightedNetBounds=0;
const banks=[];
for(let d of [1,2,3]){
 const n=2**d,S=Array.from({length:d+1},(_,j)=>dyad(4*(8**j))),A=[],Z=[],Bv=[];
 for(let s=0;s<n;s++){
   let a=q(1),z=0;for(let k=1;k<=d;k++){const bit=(s>>(d-k))&1;if(bit){a=a.add(S[k].mul(2));z+=18*8**(d-k)}}
   A.push(a);Z.push(z);Bv.push(q(1n<<B(z)));
 }
 const lambda=dyad(4*Z[n-1]+12*8**d+10),lambda2=lambda.pow(2);
 const P=[];
 for(let i=0;i<=d;i++){let j=d-i;
   for(let p=0;p<2**j;p+=2)for(let q0=0;q0<2**i;q0+=2){
     const u=2**i*p,w=2**j*q0,X=A[u].sub(S[j].pow(3).div(4)),Y=Bv[w].mul(S[j].pow(2)),H=Y.pow(2);
     let L=lambda2.mul(X.pow(2)).add(lambda2.pow(2).mul(H.pow(2).add(H.pow(4)))),
         perturb=lambda2.mul(H.pow(2).add(H.pow(4)));
     assert(L.cmp(1)<=0&&perturb.cmp(S[d].pow(6).div(4))<=0,"common stereographic lift scale");
     // Lower proxy for the fixed z-row residual divided by the designated margin bound.
     const e=Y.pow(4).div(S[d].pow(4)).div(8);
     assert(Y.pow(4).div(q(1).add(L).pow(2)).div(S[d].pow(4).mul(2)).cmp(e)>=0,"fixed z restriction / margin ratio");
     const E=S[d].pow(3).mul(8).pow(1); // E_d is reciprocal of this quantity.
     if(j<d)assert(e.mul(E).cmp(1)>=0,"large off-level normalized residual");
     P.push({i,j,p,q0,u,w,X,Y,H,L,perturb,e});rowsChecked++;zResidualChecks++;
   }
 }
 const queries=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   let hits=[];
   for(let i=0;i<P.length;i++){
     let {j,u,w,X,Y,H,perturb,L}=P[i],trueHit=Math.floor(s/(2**P[i].i))===P[i].p&&Math.floor(t/(2**j))===P[i].q0;
     const delta=A[s].sub(X),h=Y.div(Bv[t]),Dq=delta.pow(2).add(h.pow(4)).sub(h.pow(2).mul(2));
     assert(Dq.cmp(0)===(trueHit?-1:1),"original ellipse table");ellipseSigns++;
     const sphericalNumerator=Dq.add(perturb);assert(sphericalNumerator.cmp(0)===(trueHit?-1:1),"actual affine stereographic score factor");
     sphericalSigns++;if(trueHit)hits.push(i);
     if(P[i].i===0&&s===u&&t===0){
       assert(sphericalNumerator.neg().div(q(1).add(L)).cmp(S[d].pow(4).mul(2))<=0,"dedicated actual margin upper");marginUpperChecks++;
     }
   }
   assert(new Set(hits.map(i=>P[i].i)).size===hits.length,"one hit per level");queries.push(hits);
 }
 const E=q(1).div(S[d].pow(3).mul(8));
 let Wcases=[];
 for(let mode of [0,1,2])for(let padded of [false,true]){
   const Wts=P.map((p,i)=>p.i===0?dyad(mode===0?0:(i%3)*mode):dyad(ceilLog2(q(1).add(p.e))+ceilLog2(q(d))+mode*((i%3)+1)+1));
   let W=sum(Wts).add(padded?q(2*n):q(0)),weightedResidual=sum(P.map((p,i)=>p.e.mul(Wts[i]))),K=q(4);
   assert(weightedResidual.cmp(W.mul(K))<=0,"proxy mean residual budget");weightedBudgets++;
   let thresholds=[W.div(n),W.div(2*n),W.div(q(n).mul(E)),W.div(q(n).mul(E.pow(2)))];
   for(let Q of queries){let mass=sum(Q.map(i=>Wts[i]));if(mass.cmp(0)>0)thresholds.push(mass,mass.div(2))}
   const dedup=[...new Map(thresholds.map(x=>[x.str(),x])).values()];
   for(let r of dedup){
     let marked=P.map((p,i)=>p.i===0?Wts[i].cmp(r.div(2))>=0:Wts[i].mul(p.e).cmp(E.mul(r).div(2*d))>=0),
        R=W.div(r),bound=R.mul(q(2).add(K.mul(2*d).div(E)));
     assert(q(marked.filter(Boolean).length).cmp(bound)<=0,"explicit charge-net bound");weightedNetBounds++;
     for(let Q of queries){let mass=sum(Q.map(i=>Wts[i]));if(mass.cmp(r)>=0){assert(Q.some(i=>marked[i]),"all heavy exact query traces hit");weightedHeavyQueries++}}
     weightedThresholds++;
   }
   Wcases.push({mode,padded,thresholds:dedup.length});
 }
 banks.push({d,rows:P.length,cells:queries.length,lambdaExponent:4*Z[n-1]+12*8**d+10,offLevelRatioLog2:12*8**d-3,weightCases:Wcases});
}
const report={rowsChecked,ellipseSigns,sphericalSigns,zResidualChecks,marginUpperChecks,weightedBudgets,weightedThresholds,weightedHeavyQueries,weightedNetBounds,banks};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));else text(JSON.stringify(report,null,2));
