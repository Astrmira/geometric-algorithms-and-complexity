"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
function line(p,u){A(norm(u).eq(1),"unit line direction");let a=sub(p,scale(u,dot(p,u)));A(dot(a,u).eq(0),"foot");return {a,u}}
function dist(c,L){return norm(sub(c,L.a)).sub(dot(c,L.u).pow(2))}
function proj(c,L){return add(L.a,scale(L.u,dot(c,L.u)))}
function f(c,L,M){return dist(c,L).sub(dist(c,M))}
function explicitF(c,L,M){return dot(c,M.u).pow(2).sub(dot(c,L.u).pow(2)).sub(dot(sub(L.a,M.a),c).mul(2)).add(norm(L.a)).sub(norm(M.a))}
function dir(a,b){let den=q(1).add(a.pow(2)).add(b.pow(2));return [a.mul(2).div(den),b.mul(2).div(den),q(1).sub(a.pow(2)).sub(b.pow(2)).div(den)]}

let seed=991327,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
const ex=v(1,0,0),ey=v(0,1,0),ez=v(0,0,1),zero=v(0,0,0);
const maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b),sqDist=(a,b)=>norm(sub(a,b));
function unitPlanar(a){let d=q(1).add(a.pow(2));return v(q(1).sub(a.pow(2)).div(d),a.mul(2).div(d),0)}
function makeBasis(u){if(vecEq(u,ez))return [ex,ey];let w=sub(ez,u),w2=norm(w);return [sub(ex,scale(w,dot(w,ex).mul(2).div(w2))),sub(ey,scale(w,dot(w,ey).mul(2).div(w2)))]}
function detU(U){return dot(U[0],cross(U[1],U[2]))}
function toC(t,U){let d=detU(U);A(!d.eq(0),"independent direction transform");return scale(add(add(scale(cross(U[1],U[2]),t[0]),scale(cross(U[2],U[0]),t[1])),scale(cross(U[0],U[1]),t[2])),q(1).div(d))}
function isSkew(LL){return LL.every((L,i)=>LL.every((K,j)=>i===j||!dot(sub(L.a,K.a),cross(L.u,K.u)).eq(0)))}
function chosenLL(U,r){
 for(let z=0;z<50;z++){
  let LL=U.map((u,i)=>{let [a,b]=makeBasis(u),w=unitPlanar(q(rand(17)+i+1,19));let foot=scale(add(scale(a,w[0]),scale(b,w[1])),r);return line(foot,u)});
  if(isSkew(LL))return LL;
 }throw Error("failed skew bank selection");
}
let actualPowers=0,singletons=0,widthChecks=0,residualChecks=0;
function singleton(LL,cbase,c,s,extra,leftFactor=q(1),rightFactor=q(1)){
 let b2=maxQ(LL.map(L=>dist(c,L))).add(extra),X=[],labels=[];
 for(let i=0;i<3;i++){
  let x=proj(cbase,LL[i]),u=LL[i].u,ss=[s.mul(leftFactor).mul(-3),s.mul(leftFactor).mul(-2),s.mul(leftFactor).neg(),q(0),s.mul(rightFactor),s.mul(rightFactor).mul(2),s.mul(rightFactor).mul(3)];
  let P=ss.map(t=>add(x,scale(u,t))),H=[];
  for(let j=0;j<P.length;j++){if(sqDist(c,P[j]).cmp(b2)<0)H.push(j);actualPowers++}
  A(H.length===1&&H[0]===3,"actual interior singleton physical trace");singletons++;
  let w2=b2.sub(dist(c,LL[i]));A(w2.cmp(0)>0&&w2.cmp(s.pow(2))<=0&&sqDist(proj(c,LL[i]),x).cmp(w2)<0,"actual interval width and scalar error");widthChecks++;
  X.push(dot(x,u));labels.push(P.map(y=>dot(y,u)));
 }
 for(let i=1;i<3;i++){A(dist(c,LL[0]).sub(dist(c,LL[i])).abs().cmp(s.pow(2))<=0,"distance difference residual");residualChecks++}
 return {X,labels,b2};
}
function Fphysical(c,LL){return [f(c,LL[0],LL[1]),f(c,LL[0],LL[2])]}
function Fr(t,LL){
 const U=LL.map(L=>L.u),cc0=toC(zero,U);
 const dd=Fphysical(cc0,LL),columns=[ex,ey,ez].map(e=>scale(sub(Fphysical(toC(e,U),LL),Fphysical(toC(scale(e,q(-1)),U),LL)),q(1,2)));
 let br=[0,1].map(i=>columns.map(x=>x[i]));
 let FF=T=>[T[1].pow(2).sub(T[0].pow(2)).add(dot(br[0],T)).add(dd[0]),T[2].pow(2).sub(T[0].pow(2)).add(dot(br[1],T)).add(dd[1])];
 let JJ=T=>[add(v(T[0].mul(-2),T[1].mul(2),0),br[0]),add(v(T[0].mul(-2),0,T[2].mul(2)),br[1])];
 A(vecEq(FF(t),Fphysical(toC(t,U),LL)),"actual distance difference in projection coordinates");
 return {br,dd,FF,JJ,U};
}
let indepHigh=0,indepLow=0,extremeAngles=0,projectionIdentityChecks=0,distanceIdentityChecks=0,jacobianGramChecks=0,newtonTaylorChecks=0,newtonContractionChecks=0,newtonInverseChecks=0,newtonCandidateChecks=0,lowLambdaChecks=0,lowPairProjectionChecks=0,lowParamBankChecks=0,lowParamBanks=0;
function lowCandidateBank(FF,JJ,t,X,labels,s,lam){
 let J=JJ(t),combR=add(scale(J[0],lam[0]),scale(J[1],lam[1])),l2=norm(lam);
 A(norm(combR).cmp(l2.mul(s.pow(2)).mul(400))<0,"actual low projection-space row combination");lowLambdaChecks++;
 let qv=[lam[0].add(lam[1]).neg(),lam[0],lam[1]],ii=[0,1,2].filter(i=>qv[i].pow(2).mul(16).cmp(l2)>=0);
 A(ii.length>=2,"at least two robust q coefficients");let chosen=ii.slice(0,2);
 let phis=chosen.map(i=>t[i].sub(combR[i].div(qv[i].mul(2))));
 for(let h=0;h<2;h++){let i=chosen[h];A(t[i].sub(phis[h]).abs().cmp(s.mul(40))<0&&X[i].sub(phis[h]).abs().cmp(s.mul(41))<0,"actual scalar candidate near one-parameter quotient");lowPairProjectionChecks++}
 // Recover b rows exactly from J and t, then enumerate every circular bank event using rational projective directions.
 let bb=[sub(J[0],v(t[0].mul(-2),t[1].mul(2),0)),sub(J[1],v(t[0].mul(-2),0,t[2].mul(2)))],qcoeff=[[q(-1),q(-1)],[q(1),q(0)],[q(0),q(1)]];
 let forms=[];
 for(let i of chosen){forms.push(qcoeff[i]);let bi=[bb[0][i],bb[1][i]];
  for(let x of labels[i])for(let sign of [-1,1])forms.push(add(bi,scale(qcoeff[i],x.add(s.mul(41*sign)).mul(2))));
 }
 let rays=[],keys=new Set();
 function addRay(r){if(norm(r).eq(0))return;let j=r.find(z=>!z.eq(0)).abs();r=scale(r,q(1).div(j));let key=r.map(z=>z.str()).join(",");if(!keys.has(key)){keys.add(key);rays.push(r)}}
 for(let f of forms)if(!norm(f).eq(0)){let r=[f[1].neg(),f[0]];addRay(r);addRay(scale(r,q(-1)))}
 const half=r=>r[1].cmp(0)>0||r[1].eq(0)&&r[0].cmp(0)>=0?0:1;
 const det=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
 rays.sort((a,b)=>half(a)-half(b)||-det(a,b).cmp(0));
 let samples=[];
 for(let i=0;i<rays.length;i++){let a=rays[i],b=rays[(i+1)%rays.length];samples.push(a);let z=add(a,b);if(norm(z).eq(0)||det(a,b).eq(0))z=[a[1].neg(),a[0]];samples.push(z)}
 function bank(l){let H=[];for(let i of chosen){let qi=dot(qcoeff[i],l);if(qi.eq(0))return null;let bval=bb[0][i].mul(l[0]).add(bb[1][i].mul(l[1])),phi=bval.neg().div(qi.mul(2));H.push(labels[i].filter(x=>x.sub(phi).abs().cmp(s.mul(41))<=0).map(x=>x.str()))}return JSON.stringify(H)}
 let sigs=new Set(samples.map(bank).filter(x=>x!==null));A(sigs.has(bank(lam)),"actual low-J row combination represented in exact circular bank enumeration");lowParamBankChecks++;lowParamBanks+=sigs.size;
}
function highNewton(FF,JJ,t,s,LL,U,X){
 let Fc=FF(t),J=JJ(t),Gram=[[dot(J[0],J[0]),dot(J[0],J[1])],[dot(J[1],J[0]),dot(J[1],J[1])]],z=s.pow(2).mul(400),a=Gram[0][0].sub(z),b=Gram[1][1].sub(z);
 if(a.cmp(0)<0||b.cmp(0)<0||a.mul(b).sub(Gram[0][1].pow(2)).cmp(0)<0)return false;
 indepHigh++;jacobianGramChecks++;
 let det=Gram[0][0].mul(Gram[1][1]).sub(Gram[0][1].pow(2)),Mi=[[Gram[1][1].div(det),Gram[0][1].neg().div(det)],[Gram[0][1].neg().div(det),Gram[0][0].div(det)]],M=y=>add(scale(J[0],dot(Mi[0],y)),scale(J[1],dot(Mi[1],y)));
 for(let i=0;i<2;i++){let e=v(i===0?1:0,i===1?1:0);A(vecEq(J.map(r=>dot(r,M(e))),e),"exact row-space inverse in projection coordinates");newtonInverseChecks++}
 let zz=zero,prev=null;
 for(let i=0;i<2;i++){
  let Qz=v(zz[1].pow(2).sub(zz[0].pow(2)),zz[2].pow(2).sub(zz[0].pow(2))),Ta=add(add(Fc,J.map(r=>dot(r,zz))),Qz);
  A(vecEq(FF(add(t,zz)),Ta)&&vecEq(Fphysical(toC(add(t,zz),U),LL),Ta),"exact physical and projection Taylor identity");newtonTaylorChecks++;
  let next=scale(M(add(Fc,Qz)),q(-1)),step=sub(next,zz);
  A(norm(next).cmp(s.pow(2))<=0,"projection-space Newton stays in O(s) radius");
  if(prev){A(norm(step).mul(2500).cmp(norm(prev))<=0,"exact projected quadratic contraction ≤1/50");newtonContractionChecks++}
  zz=next;prev=step;
 }
 for(let i=0;i<3;i++){A(X[i].sub(t[i]).abs().cmp(s)<0,"true label scalar near original t");newtonCandidateChecks++}return true;
}
// Independent high-J examples, including nearly dependent directions with massive rational inverse.
for(let b of [0,8,30,80,150]){
 let eps=q(1,1n<<B(b)),U=b===0?[ex,ey,ez]:[ex,ey,dir(eps,q(1).sub(eps))];
 if(detU(U).eq(0))U=[ex,ey,dir(eps,eps)];
 let LL=chosenLL(U,q(7)),d0=detU(U);if(b>0){A(d0.abs().cmp(q(1,1n<<B(b-2)))<0,"arbitrarily tiny orientation determinant");extremeAngles++}
 for(let j=0;j<6;j++){
  let s=q(1,1n<<B(12+b+rand(8))),c=scale(v(rand(7)-3,rand(7)-3,rand(7)-3),s.pow(2).div(1000)),cbase=zero,inv=singleton(LL,cbase,c,s,s.pow(2).div(16)),t=U.map(u=>dot(c,u));
  A(vecEq(toC(t,U),c),"exact highly conditioned projection coordinate inverse");projectionIdentityChecks++;
  let H=Fr(t,LL);distanceIdentityChecks++;
  if(!highNewton(H.FF,H.JJ,t,s,LL,U,inv.X)){
   let J=H.JJ(t),lam=v(1,-1);if(norm(add(J[0],scale(J[1],q(-1)))).cmp(s.pow(2).mul(800))<0){lowCandidateBank(H.FF,H.JJ,t,inv.X,inv.labels,s,lam);indepLow++}
  }
 }
}
// Independent low-J examples: rows can individually be huge while their difference is tiny, all lines still skew.
for(let b of [4,16,40,100,180]){
 let R=q(1n<<B(b)),tiny=q(1,1n<<B(2*b+12)),u=unitPlanar(tiny),LL=[line(v(0,0,R),ex),line(v(R,0,0),ey),line(scale(u,R),ez)];
 A(isSkew(LL),"nearly intersecting but truly skew triple");
 for(let j=0;j<5;j++){
  let s=q(1,1n<<B(b+2)),c=scale(v(1,1,1),s.pow(2).div(R.mul(100))),inv=singleton(LL,zero,c,s,s.pow(2).div(16)),t=c,H=Fr(t,LL),J=H.JJ(t);
  A(norm(J[0]).cmp(R.pow(2))>0&&norm(J[1]).cmp(R.pow(2))>0,"each projected row is huge");
  lowCandidateBank(H.FF,H.JJ,t,inv.X,inv.labels,s,v(1,-1));indepLow++;distanceIdentityChecks++;
 }
}
// Dependent directions with varying near-parallel orientations and tiny height differences.
let depHigh=0,depLow=0,depEliminationChecks=0,depLevelCrossings=0,depLowGradientChecks=0,depAffineBankChecks=0,depAffineBanks=0,depProjectionChecks=0,depExtremeHeight=0;
for(let b of [0,5,16,60,120]){
 let eps=q(1,1n<<B(b+3)),U=[ex,unitPlanar(eps),unitPlanar(eps.mul(2))],zpar=[q(0),q(1,2),eps],zz=zpar.map(a=>a.mul(2).div(q(1).add(a.pow(2)))),hh=zpar.map(a=>q(1).sub(a.pow(2)).div(q(1).add(a.pow(2))));
 let LL=U.map((u,i)=>line(v(u[1].neg().mul(hh[i]),u[0].mul(hh[i]),zz[i]),u));A(isSkew(LL),"all dependent-direction carriers genuinely skew");if(b>0)depExtremeHeight++;
 let lam=zz[2].sub(zz[0]).div(zz[1].sub(zz[0])),qv=[lam.sub(1),lam.neg(),q(1)];A(lam.cmp(0)>0&&lam.cmp(1)<0,"height extremes chosen");
 let Tmap=C=>U.map(u=>dot(C,u)),vx=Tmap(ex),vy=Tmap(ey),n=cross(vx,vy);A(norm(n).cmp(0)>0,"rank-two direction projection plane");
 const Gphys=c=>f(c,LL[0],LL[2]).sub(f(c,LL[0],LL[1]).mul(lam)),G0=Gphys(zero);
 let Lx=Gphys(ex).sub(Gphys(scale(ex,q(-1)))).div(2),Ly=Gphys(ey).sub(Gphys(scale(ey,q(-1)))).div(2),b2lin=Ly.div(U[1][1]),bvec=v(Lx.sub(b2lin.mul(U[1][0])),b2lin,0);
 const G=t=>dot(qv,t.map(z=>z.pow(2))).add(dot(bvec,t)).add(G0);
 for(let j=0;j<10;j++){
  let s,c,base,extra;
  if(j<5){s=q(1,1n<<B(14+b+rand(8)));c=scale(v(1,2,1),s.pow(2).div(100));base=zero;extra=s.pow(2).div(16)}
  else {s=q(1n<<B(b+5));c=v(q(rand(9)-4,3),q(rand(9)-4,5),q(rand(9)-4,7));base=c;extra=q(1)}
  let inv=singleton(LL,base,c,s,extra),t=Tmap(c);A(dot(n,t).eq(0),"actual projection vector lies in plane V");
  A(G(t).eq(Gphys(c)),"exact quadratic and affine elimination in projection plane");depEliminationChecks++;
  A(G(t).abs().cmp(s.pow(2).mul(2))<=0,"exact eliminated residual bound");
  let full=add(t.map((x,i)=>x.mul(qv[i]).mul(2)),bvec),mu=dot(full,n).div(norm(n)),g=sub(full,scale(n,mu));
  if(norm(g).cmp(s.pow(2).mul(256))>=0){
   depHigh++;let z=scale(g,s.pow(2).mul(5).div(norm(g))),tt=add(t,z),target=s.pow(2).mul(2);
   A(dot(n,tt).eq(0)&&norm(z).cmp(s.pow(2))<0,"exact short displacement within V");
   A(G(tt).cmp(target)>=0&&G(t).cmp(target)<=0,"exact rational crossing of fixed level using tangent gradient");depLevelCrossings++;
  }else{
   depLow++;let ii=[0,1,2].filter(i=>qv[i].abs().cmp(q(1,2))>=0).slice(0,2);A(ii.length===2,"two robust diagonal coefficients");depLowGradientChecks++;
   for(let i of ii){let phi=mu.mul(n[i]).sub(bvec[i]).div(qv[i].mul(2));A(t[i].sub(phi).abs().cmp(s.mul(16))<0&&inv.X[i].sub(phi).abs().cmp(s.mul(17))<0,"actual low-grad projection candidate near affine normal parameter");depProjectionChecks++}
   let ts=[];
   for(let i of ii)if(!n[i].eq(0))for(let x of inv.labels[i])for(let side of [-1,1])ts.push(x.add(s.mul(17*side)).mul(qv[i]).mul(2).add(bvec[i]).div(n[i]));
   ts.sort((a,b)=>a.cmp(b));ts=ts.filter((x,i)=>i===0||!x.eq(ts[i-1]));let params=ts.length?[ts[0].sub(1),...ts]:[q(0)];
   for(let i=0;i+1<ts.length;i++)params.push(ts[i].add(ts[i+1]).div(2));if(ts.length)params.push(ts.at(-1).add(1));
   const bank=m=>JSON.stringify(ii.map(i=>{let phi=m.mul(n[i]).sub(bvec[i]).div(qv[i].mul(2));return inv.labels[i].filter(x=>x.sub(phi).abs().cmp(s.mul(17))<=0).map(x=>x.str())}));
   let S=new Set(params.map(bank));A(S.has(bank(mu)),"actual normal parameter represented by affine event bank");depAffineBankChecks++;depAffineBanks+=S.size;
  }
 }
}
let scaleBanks=0,scaleLabels=0,scaleClasses=0,forwardSepChecks=0,backwardSepChecks=0,occupancyChecks=0,scaleSpreadChecks=0,scaleTrueTraces=0,scaleTruePowers=0,scaleBoundaryClassChecks=0;
function powB(Bb,k){return k>=0?q(B(Bb)**B(k)):q(1,B(Bb)**B(-k))}
function classify(x,Bb){let k=0;if(x.cmp(1)>=0){while(x.cmp(powB(Bb,k+1))>=0)k++}else{while(x.cmp(powB(Bb,k))<0)k--}A(x.cmp(powB(Bb,k))>=0&&x.cmp(powB(Bb,k+1))<0,"exact half-open scale class");scaleBoundaryClassChecks++;return k}
function scaleStock(P,Bb){
 let bins=new Map();for(let i=1;i+1<P.length;i++){let l=P[i].sub(P[i-1]),r=P[i+1].sub(P[i]),w=maxQ([l,r]),k=classify(w,Bb),a=powB(Bb,k),s=powB(Bb,k+1);
 if(!bins.has(k))bins.set(k,[]);bins.get(k).push({x:P[i],left:l,right:r,a,s});scaleLabels++}
 for(let [k,H] of bins){let a=powB(Bb,k),F=H.filter(p=>p.right.cmp(a)>=0),R=H.filter(p=>p.left.cmp(a)>=0);
  for(let i=1;i<F.length;i++){A(F[i].x.sub(F[i-1].x).cmp(a)>=0,"forward large-gap subclass exactly separated");forwardSepChecks++}
  for(let i=1;i<R.length;i++){A(R[i].x.sub(R[i-1].x).cmp(a)>=0,"backward large-gap subclass exactly separated");backwardSepChecks++}
  for(let j=0;j<H.length;j++)for(let k2=j;k2<H.length;k2++){let len=H[k2].x.sub(H[j].x);A(q(k2-j+1).cmp(q(2).add(len.div(a).mul(2)))<=0,"arbitrary band population bounded by two separated classes");occupancyChecks++}
  scaleClasses++;
 }scaleBanks++;return bins;
}
for(let Bb of [2,3,8,16]){
 for(let z=0;z<8;z++){
  let P=[q(0)],x=q(0);
  for(let j=0;j<55;j++){
   let e=rand(401)-200,g=powB(Bb,e);if(j%3===1)g=g.mul(q(1+rand(Bb-1)));if(j%3===2)g=g.mul(q(1,1n<<B(rand(150))));
   x=x.add(g);P.push(x);
  }
  let bins=scaleStock(P,Bb),ks=[...bins.keys()].sort((a,b)=>a-b);
  if(ks.length>=3){let min=maxQ([bins.get(ks[0])[0].left,bins.get(ks[0])[0].right]),max=maxQ([bins.get(ks.at(-1))[0].left,bins.get(ks.at(-1))[0].right]);A(max.div(min).cmp(powB(Bb,ks.length-2))>0,"exact local-gap spread across distinct scales");scaleSpreadChecks++}
 }
}
// Actual stock with extremely unequal neighboring gaps, several shared gap scales, and true singleton ball triples.
let d=q(2),c00=v(0,0,d.div(2)),w=v(1,1,0),U=[ex,ey,v(q(1,3),q(2,3),q(2,3))],LL=[line(zero,ex),line(v(0,0,d),ey),line(add(c00,scale(cross(U[2],w),d.div(2))),U[2])];
let total=[[],[],[]],base=q(0),samples=[];
for(let j=0;j<13;j++){
 let s=powB(2,20*j-120),left=s.mul(q(1,1n<<B(40+j)));base=base.add(s.mul(10));let c=add(c00,scale(w,base)),r2=dist(c,LL[0]).add(left.pow(2).div(16)),X=[];
 for(let i=0;i<3;i++){A(dist(c,LL[i]).eq(dist(c,LL[0])),"common line tangent center");let t=dot(c,U[i]);total[i].push(t.sub(left),t,t.add(s));X.push(t)}
 samples.push({c,r2,X,s});
}
for(let i=0;i<3;i++)scaleStock(total[i],2);
for(let Qr of samples){
 for(let i=0;i<3;i++){
  let H=[];for(let t of total[i]){let P=add(LL[i].a,scale(LL[i].u,t));if(sqDist(P,Qr.c).cmp(Qr.r2)<0)H.push(t);scaleTruePowers++}
  A(H.length===1&&H[0].eq(Qr.X[i]),"true singleton ball among all other heterogeneous-scale labels");
  let idx=total[i].findIndex(x=>x.eq(Qr.X[i])),gap=maxQ([total[i][idx].sub(total[i][idx-1]),total[i][idx+1].sub(total[i][idx])]);A(gap.eq(Qr.s),"local class determined by large opposite gap, tiny other gap irrelevant");
 }
 scaleTrueTraces++;
}
const result={actualPowers,singletons,widthChecks,residualChecks,indepHigh,indepLow,extremeAngles,projectionIdentityChecks,distanceIdentityChecks,jacobianGramChecks,newtonTaylorChecks,newtonContractionChecks,newtonInverseChecks,newtonCandidateChecks,lowLambdaChecks,lowPairProjectionChecks,lowParamBankChecks,lowParamBanks,depHigh,depLow,depEliminationChecks,depLevelCrossings,depLowGradientChecks,depAffineBankChecks,depAffineBanks,depProjectionChecks,depExtremeHeight,scaleBanks,scaleLabels,scaleClasses,forwardSepChecks,backwardSepChecks,occupancyChecks,scaleSpreadChecks,scaleTrueTraces,scaleTruePowers,scaleBoundaryClassChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
