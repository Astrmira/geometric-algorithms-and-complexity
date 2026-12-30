"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b);
const trim=P=>{let Q=P.slice();while(Q.length>1&&Q.at(-1).eq(0))Q.pop();return Q};
const isZero=P=>P.length===1&&P[0].eq(0);
function padd(P,Q){return trim(range(Math.max(P.length,Q.length)).map(i=>(P[i]||q(0)).add(Q[i]||q(0))))}
function pscale(P,c){return trim(P.map(z=>z.mul(c)))}
function psub(P,Q){return padd(P,pscale(Q,q(-1)))}
function pmul(P,Q){let M=range(P.length+Q.length-1).map(()=>q(0));for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)M[i+j]=M[i+j].add(P[i].mul(Q[j]));return trim(M)}
function peval(P,x){let z=q(0);for(let i=P.length-1;i>=0;i--)z=z.mul(x).add(P[i]);return z}
function pder(P){return P.length===1?[q(0)]:trim(P.slice(1).map((z,i)=>z.mul(i+1)))}
function prem(P,Q){let R=P.slice();while(R.length>=Q.length&&!isZero(R)){let c=R.at(-1).div(Q.at(-1)),s=R.length-Q.length;for(let j=0;j<Q.length;j++)R[s+j]=R[s+j].sub(Q[j].mul(c));R=trim(R)}return R}
function sturm(P){P=trim(P);if(P.length===1)return [P];let S=[P,pder(P)];while(!isZero(S.at(-1))){let h=pscale(prem(S.at(-2),S.at(-1)),q(-1));if(isZero(h))break;S.push(h)}return S}
function variation(S,x){let p=0,n=0;for(let P of S){let s=peval(P,x).cmp(0);if(s){if(p&&s!==p)n++;p=s}}return n}
function pol(...a){return a.map(x=>q(x))}
let seed=27591,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let controls=[],curveChecks=0,gapChecks=0,physicalPowerChecks=0,polynomialIdentityChecks=0,rootCountChecks=0,hiddenRootSplits=0,componentBounds=0,heavyQueries=0,qualifyingWitnesses=0,whollyHitIntervals=0,periodicHitChecks=0,weightedSupportChecks=0,probabilityExponentChecks=0,heteroScaleChecks=0;
for(let kind=0;kind<3;kind++){
 let gg=kind===0?4:kind===1?5:6,D=7,AA=2,curves=[];
 for(let i=0;i<gg;i++){
  let center=v(q(i-gg/2|0,5),q((i*i)%5-2,7),q(i%3-1,9)),typ=(i+kind)%4,den=pol(1),coords;
  if(typ===0)coords=[pol(center[0],1),pol(center[1],q(1,3)),pol(center[2],q(-1,5))];
  if(typ===1)coords=[pol(center[0],1),pol(center[1],0,q(1,3)),pol(center[2],0,q(1,5))];
  if(typ===2)coords=[pol(center[0],1),pol(center[1],0,q(1,4)),pol(center[2],0,0,q(1,6))];
  if(typ===3){den=pol(1,0,1);coords=[padd(pscale(den,center[0]),pol(1,0,-1)),padd(pscale(den,center[1]),pol(0,2)),pscale(den,center[2])]}
  let n=440+12*i+(kind*80),Z=[q(-1)],z=q(-1),step=q(1,n);
  for(let j=1;j<n;j++){z=z.add(step.mul(j%4===0?2:1));Z.push(z)}
  // Distinct absolute parameter scales can be exponentially different.
  let exp=40*(i-gg+kind),sigma=exp>=0?q(1n<<B(exp)):dyad(-exp),params=Z.map(z=>z.mul(sigma)),ai=step.mul(sigma),bi=ai.mul(2);
  for(let j=1;j<params.length;j++){let w=params[j].sub(params[j-1]);A(w.cmp(ai)>=0&&w.cmp(bi)<=0,"actual heterogeneous parameter gaps in [a,2a]");gapChecks++}
  let P=Z.map(z=>scale(coords.map(f=>peval(f,z)),q(1).div(peval(den,z))));
  A(P.every((p,j)=>!j||!p.every((x,k)=>x.eq(P[j-1][k]))),"actual continuous curve selected labels distinct");
  if(i>0){let ratio=sigma.div(curves.at(-1).sigma);A(ratio.eq(q(1n<<40n)),"absolute adjacent carrier parameter scales differ by 2^40");heteroScaleChecks++}
  curves.push({i,typ,coords,den,n,Z,params,sigma,ai,bi,P});curveChecks++;
 }
 let keys=new Set();for(let L of curves)for(let p of L.P){let key=p.map(z=>z.str()).join(',');A(!keys.has(key),'all carriers share one distinct physical stock');keys.add(key)}
 let N=curves.reduce((s,L)=>s+L.n,0),r0=16*AA*D*gg,rlist=[r0];if(r0*3/2<N)rlist.push(Math.floor(r0*3/2));
 let queries=[];
 for(let j=0;j<24;j++){let c=v(q(rand(15)-7,9),q(rand(15)-7,8),q(rand(15)-7,7)),r2=q(1+rand(16),5);queries.push({c,r2})}
 for(let r2 of [q(1,4),q(1),q(2),q(4),q(9),q(16)])queries.push({c:v(0,0,0),r2});
 // Query through a curve extremum with an exact boundary root.
 queries.push({c:v(0,0,1),r2:q(1)});
 let rep={g:gg,N,thresholds:rlist,queries:queries.length,heavy:0,weighted:0};
 for(let Qr of queries){
  let {c,r2}=Qr,info=[];
  for(let L of curves){
   let den=L.den,P=L.coords.map((f,j)=>psub(f,pscale(den,c[j]))),power=pscale(pmul(den,den),r2.neg());
   for(let f of P)power=padd(power,pmul(f,f));
   A(power.length<=7,"cleared actual rational ball-power degree<=6");
   let S=sturm(power),blocks=[],block=null,prev=-2,prevV=0,H=0;
   for(let j=0;j<L.n;j++){
    let z=L.Z[j],pn=peval(power,z),dv=peval(den,z);
    A(dv.cmp(0)>0&&pn.eq(norm(sub(L.P[j],c)).sub(r2).mul(dv.pow(2))),"actual geometric ball power equals cleared parameter polynomial");physicalPowerChecks++;polynomialIdentityChecks++;
    if(pn.cmp(0)<0){
      H++;let vv=variation(S,z);
      if(j!==prev+1||vv!==prevV){if(j===prev+1&&vv!==prevV)hiddenRootSplits++;block=[];blocks.push(block)}
      else{A(prevV-vv===0,"no real polynomial zero between two adjacent strict hit parameters");rootCountChecks++}
      block.push(j);prev=j;prevV=vv;
    }
   }
   A(blocks.length<=D,"at most fixed continuous hit components on actual curve");componentBounds++;
   for(let b of blocks)if(b.length>=2){
    A(variation(S,L.Z[b[0]])===variation(S,L.Z[b.at(-1)]),"whole closed witness interval has no zero between strict hits");whollyHitIntervals++;
   }
   info.push({L,power,S,blocks,H});
  }
  for(let r of rlist){
   let total=info.reduce((s,L)=>s+L.H,0);if(total<r)continue;heavyQueries++;rep.heavy++;
   let K=[];for(let x=1;x<=r;x*=2)if(x>=r/(4*gg))K.push(x);let weighted=0,qual=[],periodHit=0;
   for(let k of K){
    let Hk=0,Lk=Math.floor(k/(4*AA*D));A(Lk>=1,"period stride at least one");
    for(let I of info){
     let {L,blocks,power}=I,threshold=L.ai.mul(k).div(2*D),Qb=blocks.find(b=>L.params[b.at(-1)].sub(L.params[b[0]]).cmp(threshold)>=0);
     if(!Qb)continue;Hk++;qualifyingWitnesses++;
     A(variation(I.S,L.Z[Qb[0]])===variation(I.S,L.Z[Qb.at(-1)]),"actual H_k witness contained in open ball continuously");
     A(Qb.length>=Lk,"parameter witness guarantees enough assigned labels");
     let chosen=Qb.find(j=>(j+1)%Lk===0);A(chosen!==undefined&&peval(power,L.Z[chosen]).cmp(0)<0,"actual periodic grid selects a strict hit");periodicHitChecks++;periodHit++;
    }
    weighted+=k*Hk;qual.push([k,Hk]);
   }
   A(4*weighted>=r,"exact heavy-ball dyadic support sum >=r/4");weightedSupportChecks++;rep.weighted++;
   // For a nonsaturated choice lambda=1, exponent sum is exactly the support weight divided by r.
   let totalProb=q(0);for(let [k,h] of qual)totalProb=totalProb.add(q(k*h,r));
   A(totalProb.cmp(q(1,4))>=0,"exact random-pair selection miss exponent bound");probabilityExponentChecks++;
  }
 }
 controls.push(rep);
}
// Adversarial hidden tangency zero between two neighboring strict-hit sample labels.
{let f=pol(0,0,-1,0,1),a=q(-1,10),b=q(1,10),S=sturm(f),c=v(0,1,0),r2=q(1);for(let t of [a,b]){let p=v(t,t.pow(2),0);A(norm(sub(p,c)).sub(r2).eq(peval(f,t))&&peval(f,t).cmp(0)<0,'actual strict endpoints on both sides of hidden boundary zero');physicalPowerChecks++;polynomialIdentityChecks++}A(peval(f,q(0)).eq(0)&&variation(S,a)-variation(S,b)===1,'exact Sturm detects hidden even root at unlabelled parameter zero');hiddenRootSplits++}
const result={controls,curveChecks,gapChecks,physicalPowerChecks,polynomialIdentityChecks,rootCountChecks,hiddenRootSplits,componentBounds,heavyQueries,qualifyingWitnesses,whollyHitIntervals,periodicHitChecks,weightedSupportChecks,probabilityExponentChecks,heteroScaleChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
