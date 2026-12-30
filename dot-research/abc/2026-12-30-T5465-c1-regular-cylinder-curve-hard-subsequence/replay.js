
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const sgn=x=>x>0n?1:x<0n?-1:0;
const cPow=e=>1n<<BigInt(8*e);
const words=(m,d)=>Array.from({length:m**d},(_,h)=>Array.from({length:d},(_,i)=>Math.floor(h/m**i)%m));
function table(m,d,seed){
 const W=words(m,d),Bd=[1];for(let i=1;i<d;i++)Bd.push(16*3**(m-1)*Bd[i-1]);
 const H=W.map(h=>1+h.reduce((s,x,i)=>s+3**x*Bd[i],0)),w=W.map((_,i)=>cPow(4*H[i]));
 let rng=seed>>>0;const jmap=new Map();
 function rngNext(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng}
 const V=W.map((h)=>{
   const v=[];for(let i=0;i<d;i++){
     const key=h.slice(i+1).join(",")+"|"+v.join(",")+"|"+i;
     if(!jmap.has(key))jmap.set(key,rngNext()%(m+1));
     const j=jmap.get(key);let z=h[i];
     v.push(j===m?z:z<j?z:z===j?m-1:z-1);
   }return v;
 });
 const emax=3*3**(m-1)*Bd[d-1],Tden=cPow(emax);
 const T=W.map(v=>v.reduce((s,x,i)=>s+cPow(emax-3*3**x*Bd[i]),0n));
 const encodeV=V.map(v=>v.reduce((j,x,i)=>j+x*m**i,0)),tn=encodeV.map(v=>T[v]);
 function expected(h,a,t){
   let i=d-1;while(i>=0&&W[h][i]===W[a][i])i--;
   if(i<0||W[h][i]<W[a][i])return false;
   let j=0;while(j<d&&V[h][j]===W[t][j])j++;
   if(j<i)return false;if(j>i)return true;
   return Math.min(V[h][i],W[t][i])>=W[h][i];
 }
 return {m,d,W,V,Bd,H,w,Tden,T,tn,expected};
}
let signs=0,hits=0,misses=0,robustHitMargins=0,actualRadiusPositive=0,encodedTables=0,maxAngleContraction=0;
for(const cfg of [[2,2,1],[2,2,2],[3,2,7],[3,2,9]]){
 const P=table(...cfg);encodedTables++;
 const n=P.W.length,td=P.Tden,td2=td*td;
 for(let a=0;a<n;a++)for(let t=0;t<n;t++){
   const D=16n*P.w[a],Den=D*D+1n;
   for(let h=0;h<n;h++){
     const W=P.w[h],tn=P.tn[h],sn=P.T[t],L=4n*D*W-Den,diff=(tn-sn)**2n;
     const origProd=(td2+tn*tn)*(td2+sn*sn);
     const expect=P.expected(h,a,t);
     if(expect){ok(L*origProd>32n*W*W*diff*td2,"physical robust 4x");robustHitMargins++}
     for(const power of [0,5,128,2048]){
       const S=1n<<BigInt(power),S2=S*S,M=1n<<9n;
       let test=L*(S2*td2+tn*tn)*(S2*td2+sn*sn)-8n*W*W*diff*S2*S2*td2;
       ok(sgn(test)===(expect?1:-1),"real contracted sphere strict sign");
       signs++;if(expect)hits++;else misses++;
       // Actual squared radius is [4D^2 M^2+(2S^2-M^2 Den)^2]/(M^4 Den^2)>0
       ok(4n*D*D*M*M+(2n*S2-M*M*Den)**2n>0n);actualRadiusPositive++;
       maxAngleContraction=Math.max(maxAngleContraction,power);
     }
   }
 }
}
// recursive control with direct rational sphere powers and exact unit-circle rotations
const P=table(2,2,13),n=P.W.length;
const frac=(a,b=1n)=>[a,b],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
const circle=(a,b)=>[b*b-a*a,2n*a*b,b*b+a*a];
const rot=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0],a[2]*b[2]];
const distAngle=(a,b)=>[a[2]*b[2]-a[0]*b[0]-a[1]*b[1],a[2]*b[2]];
const squareUnit=a=>a[0]*a[0]+a[1]*a[1]===a[2]*a[2];
function patch(off,frame,M,S){
 const pts=[],queries=[];
 for(let h=0;h<n;h++){
   pts.push({x:add(off,frac(1n,M*P.w[h])),v:rot(frame,circle(P.tn[h],S*P.Tden)),h});
 }
 for(let a=0;a<n;a++)for(let t=0;t<n;t++){
   const D=16n*P.w[a],Den=D*D+1n,Ac=[2n*D,M*Den],rho=[2n*S*S,M*M*Den],v=rot(frame,circle(P.T[t],S*P.Tden));
   queries.push({off,Ac,rho,v,a,t});
 }
 return {pts,queries};
}
function pow(pt,qu){
 const [Xn,Xd]=sub(pt.x,qu.off),[An,Ad]=qu.Ac,[Rn,Rd]=qu.rho,[Dn,Dd]=distAngle(pt.v,qu.v);
 const axial=2n*An*Xn*Xd-Ad*Xn*Xn;
 return axial*Rd*Dd-2n*Rn*Dn*Ad*Xd*Xd;
}
let hierarchyBase=0,hierarchyAncestor=0,hierarchyLocal=0,hierarchyOtherParent=0,outsideSlabs=0,unitCircleChecks=0,flatChordChecks=0;
const ROOT=patch([1n,4n],[1n,0n,1n],4n,1n<<10000n),KIDS=ROOT.pts.map(pt=>patch(pt.x,pt.v,1n<<10000n,1n<<40000n));
for(const pt of ROOT.pts){ok(squareUnit(pt.v));unitCircleChecks++;for(const qu of ROOT.queries){ok(sgn(pow(pt,qu))===(P.expected(pt.h,qu.a,qu.t)?1:-1));hierarchyBase++}}
const L=[];
KIDS.forEach((kid,i)=>{kid.pts.forEach(pt=>{
 ok(squareUnit(pt.v));unitCircleChecks++;L.push({...pt,parent:i});
 for(const qu of ROOT.queries){ok(sgn(pow(pt,qu))===(P.expected(i,qu.a,qu.t)?1:-1),"ancestor signs preserved");hierarchyAncestor++}
 for(let j=0;j<KIDS.length;j++)for(const qu of KIDS[j].queries){
   if(i===j){ok(sgn(pow(pt,qu))===(P.expected(pt.h,qu.a,qu.t)?1:-1),"local child signs");hierarchyLocal++}
   else{
     const X=sub(pt.x,qu.off);ok(X[0]<=0n||X[0]*qu.Ac[1]>=2n*qu.Ac[0]*X[1],"outside axial reach");outsideSlabs++;
     ok(pow(pt,qu)<0n,"other parent excluded");hierarchyOtherParent++;
   }
 }
})});
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
 const a=L[i],b=L[j],level=a.parent===b.parent?2:1,[xn,xd]=sub(a.x,b.x),[dn,dd]=distAngle(a.v,b.v);
 ok(xn!==0n&&dn>=0n);
 for(let m=1;m<=level;m++){
   ok(2n*dn*xd**BigInt(2*m)*(1n<<BigInt(2*level))<=dd*xn**BigInt(2*m),"flat chord along axial Cantor gaps");flatChordChecks++;
 }
}
const out={encodedTables,strictContractedSphereSigns:signs,hits,misses,robustFourfoldHitMargins:robustHitMargins,squaredRadiusPositiveChecks:actualRadiusPositive,maxContractionBitPower:maxAngleContraction,rootRealSites:ROOT.pts.length,leafRealSites:L.length,unitCircleRationalChecks:unitCircleChecks,baseSigns:hierarchyBase,ancestorWitnessSigns:hierarchyAncestor,localChildSigns:hierarchyLocal,otherParentRealBallExclusions:hierarchyOtherParent,axialSlabExclusions:outsideSlabs,flatChordPairChecks:flatChordChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
