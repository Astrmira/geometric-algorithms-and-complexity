"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),X0=v(1,0,0,0,1),x0=v(0,0,0,1),N=v(0,0,0,0,1);
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),U=[E[1],E[2],E[3]],V0=out(X0,X0),DV=v0=>add(out(X0,v0),out(v0,X0)),Ds=U.map(DV),jet=[V0,...Ds];
function pv(X){return sub(X,scale(X0,dot(X,X0).div(2)))}
function comp(M){return E.flatMap(a=>E.map(b=>dot(M,out(pv(a),pv(b)))))}
function proj0(M){return jet.reduce((s,a)=>add(s,scale(a,dot(M,a).div(norm(a)))),Array(25).fill(q(0)))}
function lift(v0){let J=add(out(v0,v0),DV(scale(N,q(-1,2))));return sub(J,proj0(J))}
function sx(u){let d=q(1).add(norm(u).div(4)),h=q(1).div(d);return v(...scale(u,h),h.mul(2).sub(1))}
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}

const result={weightedLayerCakeChecks:0,weightedLayerCountChecks:0,weightedFractionalMomentChecks:0,weightedPeelingMassChecks:0,banks:[],physicalCircleChecks:0,physicalLineChecks:0,actualBallHitChecks:0,actualSurfaceContainmentChecks:0,peelingRichSurfaceChecks:0,peelingNewPointChecks:0,noncontainedLeakageChecks:0,retainedCarrierChecks:0,actualSelectedBallChecks:0,residualCarrierChecks:0};
const key=x=>x.map(a=>a.str()).join("|"),T0=v(1,0,0),T1=v(0,1,0),T2=v(0,0,1),eps=q(1,1000);
function build(k,kind){
 let h0=Math.ceil(k/2),g=h0+1,points=[],ids=new Map(),carriers=[],surfaces=[],stats={k,kind,sites:0,carriers:0,peeled:0,selected:0,maxLoss:0};
 const insert=x=>{let s=key(x);if(!ids.has(s)){ids.set(s,points.length);points.push(x)}return ids.get(s)};
 function circle(center,R,U,V,extra=[]){
   let used=new Set(extra.map(insert));for(let j=1;used.size<k;j++){
      let t=q(j,4*k+1),d=q(1).add(t.pow(2)),co=q(1).sub(t.pow(2)).div(d),si=t.mul(2).div(d);
      used.add(insert(add(center,scale(add(scale(U,co),scale(V,si)),R))))
   }
   let C={center,R2:R.pow(2),U,V,ids:[...used],ballR2:R.pow(2).add(eps)};
   for(let i of C.ids){let e=sub(points[i],center);A(norm(e).eq(C.R2)&&dot(e,cross(U,V)).eq(0),'literal rational circle membership');result.physicalCircleChecks++;A(norm(e).cmp(C.ballR2)<0,'actual designated ball contains actual carrier point');result.actualBallHitChecks++}
   carriers.push(C)
 }
 function line(center,dir){
   let used=[];for(let j=0;j<k;j++)used.push(insert(add(center,scale(dir,q(j,k)))));
   let C={center,dir,ids:used,ballR2:norm(dir).add(eps)};
   for(let i of used){let e=sub(points[i],center);A(norm(cross(e,dir)).eq(0),'literal rational line membership');result.physicalLineChecks++;A(norm(e).cmp(C.ballR2)<0,'literal designated ball actual line point');result.actualBallHitChecks++}
   carriers.push(C)
 }
 function plane(z){return {name:"plane z="+z,member:p=>p[2].eq(z),contains:C=>C.dir?C.center[2].eq(z)&&C.dir[2].eq(0):C.center[2].eq(z)&&C.U[2].eq(0)&&C.V[2].eq(0)}}
 function sphere(O,R){return {name:"sphere",member:p=>norm(sub(p,O)).eq(R.pow(2)),contains:C=>{if(C.dir)return false;let d=sub(C.center,O);return dot(d,C.U).eq(0)&&dot(d,C.V).eq(0)&&norm(d).add(C.R2).eq(R.pow(2))}}}
 if(kind==="circles"){
  for(let z of [0,1]){let a0=40*z;surfaces.push(plane(q(z)));for(let j=1;j<=g;j++){
      let p=q(j,4*g),d=q(1).sub(p.pow(2)),cc=p.mul(2).div(d),rr=q(1).add(p.pow(2)).div(d);
      circle(v(a0,cc,z),rr,T0,T1,[v(a0-1,0,z),v(a0+1,0,z)])
  }}
  let O=v(1000,0,0);surfaces.push(sphere(O,q(1)));
  for(let j=1;j<=g;j++){let p=q(j,4*g),d=q(1).add(p.pow(2)),z=p.mul(2).div(d),R=q(1).sub(p.pow(2)).div(d);circle(add(O,v(0,0,z)),R,T0,T1)}
  for(let j=0;j<6;j++){
   let x=200+3*j,y=100+j,ex=[];for(let sx0 of [-1,1])for(let z of [0,1])ex.push(v(q(x).add(q(3*sx0,8)),y,z));
   circle(v(x,y,q(1,2)),q(5,8),T0,T2,ex)
  }
  circle(v(q(5006,5),0,0),q(1),T0,T2,[v(q(5003,5),0,q(-4,5)),v(q(5003,5),0,q(4,5))]);
 }else{
  surfaces.push(plane(q(0)),plane(q(1)));
  for(let z of [0,1])for(let j=1;j<=g;j++)line(v(40*z,0,z),v(1,q(j,g+1),0));
  for(let j=0;j<7;j++)line(v(200+3*j,100+j,0),v(0,0,2));
 }
 let cur=new Set(points.map((p,i)=>i)),done=new Set(),chosen=new Set(),witness=new Map(),loss=Array(carriers.length).fill(0),weights=points.map((p,i)=>1+(i*7+3)%5),w=5,W=weights.reduce((a,b)=>a+b,0),r=Math.min(...carriers.map(C=>C.ids.reduce((a,i)=>a+weights[i],0))),h=r/(2*w),total=points.length;
 const mass=I=>I.reduce((a,i)=>a+weights[i],0);
 stats.totalWeight=W;stats.r=r;stats.w=w;
 for(let surface of surfaces){
   const currentR=carriers.map((C,j)=>({C,j,list:C.ids.filter(i=>cur.has(i))}));
   let rich=currentR.filter(z=>surface.contains(z.C)&&2*mass(z.list)>=r);
   A(rich.length>h,'actual weighted rich surface');result.peelingRichSurfaceChecks++;
   let U=new Set();for(let z of rich.slice(0,Math.max(1,Math.floor(h/4)))){let m0=mass([...U]);for(let i of z.list)U.add(i);A(mass([...U])-m0>=r/4,'literal weighted rich-carrier union gain');result.peelingNewPointChecks++}
   let removed=[...cur].filter(i=>surface.member(points[i]));A(mass(removed)>=Math.max(1,Math.floor(h/4))*r/4,'actual weighted peeled surface lower mass');result.weightedPeelingMassChecks++;
   for(let {C,j,list} of currentR){
      let ct=list.filter(i=>surface.member(points[i])),contained=surface.contains(C);
      A(contained?ct.length===list.length:ct.length<=(kind==="circles"?2:1),'actual carrier geometric leakage');result.actualSurfaceContainmentChecks++;
      if(!contained&&!done.has(j)){loss[j]+=mass(ct);A(mass(ct)<=(kind==="circles"?2:1)*w,'actual leakage mass bounded by max weight times intersection count');stats.maxLoss=Math.max(stats.maxLoss,loss[j]);result.noncontainedLeakageChecks++}
      if(contained&&!done.has(j)){A(2*mass(list)>=r,'actual first captured carrier retains at least half original query threshold weight');result.retainedCarrierChecks++;let i=list[0];chosen.add(i);witness.set(j,i);done.add(j)}
   }
   for(let i of removed)cur.delete(i);stats.peeled++;
 }
 let rem=[];for(let j=0;j<carriers.length;j++)if(!done.has(j)){let C=carriers[j],rr=C.ids.filter(i=>cur.has(i));A(2*mass(rr)>=r,'actual never captured residual query weight retained');result.residualCarrierChecks++;chosen.add(rr[0]);witness.set(j,rr[0]);rem.push(rr)}
 // Exact layer-cake identities in residual stock and conservative powered moment bound.
 let degrees=Array(total).fill(0);for(let rr of rem)for(let i of rr)degrees[i]++;
 let WR=mass([...cur]),Iw=[...cur].reduce((a,i)=>a+weights[i]*degrees[i],0),layerI=0,layerW=0,mc=[];
 for(let t=1;t<=w;t++){let P=[...cur].filter(i=>weights[i]>=t),m=P.length,I=P.reduce((a,i)=>a+degrees[i],0);layerI+=I;layerW+=m;A(m*t<=WR,'actual weighted layer count mass bound');result.weightedLayerCountChecks++;mc.push(m)}
 A(layerI===Iw&&layerW===WR,'literal integer-weight layercake identities');result.weightedLayerCakeChecks+=2;
 function ceilRoot(x,b){let lo=0n,hi=1n;while(hi**BigInt(b)<x)hi*=2n;while(hi-lo>1n){let z=(hi+lo)/2n;if(z**BigInt(b)<x)lo=z;else hi=z}return x===0n?0n:hi}
 for(let [aa,bb] of [[3,7],[2,3],[6,11],[1,2]]){
   let sc=1n<<16n,sum=mc.reduce((z,m)=>z+ceilRoot(B(m)**B(aa)*sc**B(bb),bb),0n),C0=BigInt(8*bb);
   // Sum_m ceil(2^16 m^a/b) /2^16 <= C W^a/b w^(1-a/b).
   A(sum**B(bb)<=C0**B(bb)*B(W)**B(aa)*B(w)**B(bb-aa)*sc**B(bb),'exact weighted fractional layer sum upper with directed integer roots');result.weightedFractionalMomentChecks++
 }
 for(let [j,i] of witness){A(chosen.has(i)&&norm(sub(points[i],carriers[j].center)).cmp(carriers[j].ballR2)<0,'actual selected site hits actual weighted designated ball');result.actualSelectedBallChecks++}
 A(witness.size===carriers.length&&chosen.size<=16*W/r,'actual designated weighted query linear selected count');stats.sites=total;stats.carriers=carriers.length;stats.selected=chosen.size;stats.residualWeight=WR;stats.weightedIncidence=Iw;result.banks.push(stats)

}
for(let k of [32,64,96])for(let type of ["circles","lines"])build(k,type);

if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
