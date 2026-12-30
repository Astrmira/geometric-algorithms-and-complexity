"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i])),d2=(a,b)=>norm(sub(a,b));
function unit(a){let D=q(1).add(a.pow(2));return v(q(1).sub(a.pow(2)).div(D),a.mul(2).div(D),0)}
let regularQueries=0,actualSingletonPowers=0,actualWidthChecks=0,smallHBranches=0,largeHBranches=0,affineRelationChecks=0,exactRadiusTangencyChecks=0,midpointCorrectionChecks=0,physicalCenterDisplacementChecks=0,rootDifferenceChecks=0,extremeAngleChecks=0;
for(let exponent of [0,5,25,80,200,400]){
 let theta=exponent===0?q(1,2):dyad(exponent),u1=v(1,0,0),u2=unit(theta),delta=u2[1],cos=u2[0],v1=v(0,1,0),v2=v(delta.neg(),cos,0);
 A(delta.cmp(0)>0&&norm(u2).eq(1)&&norm(v2).eq(1)&&dot(u2,v2).eq(0),"actual rational nonparallel direction frame");
 if(exponent>0){A(delta.cmp(theta.mul(2))<=0,"arbitrarily small exact carrier angle");extremeAngleChecks++}
 for(let j=0;j<8;j++){
  let u=unit(q(j+1,j+3)),w=unit(q(j+4,j+6)),H1=u[0],Z1=u[1],H2=w[0],Z2=w[1];
  A(H1.cmp(0)>0&&H2.cmp(0)>0&&!Z1.eq(Z2),"two actually skew lines at distinct heights");
  let Cstar=v(q(j-4,7),q(2*j-5,11),0),phi1=dot(v1,Cstar).sub(H1),phi2=dot(v2,Cstar).sub(H2);
  let a1=add(scale(v1,phi1),v(0,0,Z1)),a2=add(scale(v2,phi2),v(0,0,Z2));
  A(dot(a1,u1).eq(0)&&dot(a2,u2).eq(0),"orthogonal carrier feet");
  for(let s of [q(1,4),delta.div(32),delta.pow(2).div(100)]){
   let e1=s.pow(2).mul(delta.pow(2)).div(100),e2=e1.mul(q(3,2));
   let Dy=e1.neg(),Dx=e2.add(cos.mul(Dy)).div(delta),c=add(Cstar,v(Dx,Dy,0)),U=[u1,u2],V=[v1,v2],phi=[phi1,phi2],aa=[a1,a2],HH=[H1.sub(e1),H2.sub(e2)],t=U.map(u=>dot(c,u));
   A(HH.every(z=>z.cmp(0)>0),"positive actual horizontal residuals");
   for(let i=0;i<2;i++){
    A(dot(V[i],c).sub(phi[i]).eq(HH[i]),"actual signed horizontal distance");
    let dstar=d2(add(aa[i],scale(U[i],dot(Cstar,U[i]))),Cstar),di=d2(add(aa[i],scale(U[i],t[i])),c),w2=q(1).sub(di);
    A(dstar.eq(1),"actual rational corrected center exactly radius1 tangent");exactRadiusTangencyChecks++;
    A(w2.cmp(0)>0&&w2.cmp(s.pow(2))<0,"true actual near-tangent halfwidth squared");actualWidthChecks++;
    for(let k=-3;k<=3;k++){let p=add(aa[i],scale(U[i],t[i].add(s.mul(k)))),power=d2(p,c).sub(1);A(power.cmp(0)!==0&&(power.cmp(0)<0)===(k===0),"actual strict unit-ball interior singleton");actualSingletonPowers++}
   }
   if(HH[0].mul(delta).cmp(s)<=0){let ratio=t[1].sub(cos.mul(t[0])).sub(delta.mul(phi1));A(ratio.abs().cmp(s)<=0,"small-H exact affine projection relation");smallHBranches++;affineRelationChecks++}
   else if(HH[1].mul(delta).cmp(s)<=0){let ratio=t[0].sub(cos.mul(t[1])).add(delta.mul(phi2));A(ratio.abs().cmp(s)<=0,"other small-H exact affine projection relation");smallHBranches++;affineRelationChecks++}
   else{
    largeHBranches++;for(let i=0;i<2;i++){let diff=[H1,H2][i].sub(HH[i]);A(diff.cmp(s.mul(delta))<0&&diff.cmp(0)>0,"exact sqrt-distance change <=s delta");rootDifferenceChecks++;A(dot(Cstar,U[i]).sub(t[i]).abs().cmp(s.mul(2))<=0,"exact corrected projection coordinate displacement O(s)");midpointCorrectionChecks++}
    A(d2(Cstar,c).cmp(s.pow(2).mul(4))<0,"exact recovered simultaneous unit tangent center within 2s");physicalCenterDisplacementChecks++;
   }
   regularQueries++;
  }
 }
}
let rnd=123456789;const rand=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return rnd%n;};
function isqrt(n){if(n===0n)return 0n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
let counterBanks=[],counterRootBrackets=0,counterFineWidthChecks=0,counterCoarseWidthChecks=0,counterActualPowerChecks=0,counterActualPairChecks=0,counterStrictHits=0,counterStrictMisses=0;
for(let qq of [4,8,16,32,64,128]){
 let qn=B(qq),s=q(1,16n*qn*qn),a=s.pow(2).div(q(16n*qn)),eps=a.pow(2).div(64),xs=[],ys=[];
 for(let i=0;i<=qq+1;i++){xs.push(q(1).sub(q(1,16).add(q(i,16n*qn)).mul(s.pow(2))));ys.push(s.mul(i))}
 let S=1n;while(q(1,S).cmp(eps.div(100))>0)S*=2n;
 let zz=[];
 for(let j=1;j<=qq;j++){
  let rad=q(1).sub(ys[j].pow(2)).sub(eps),n=rad.a*S*S/rad.b,k=isqrt(n),z=q(k,S),zp=q(k+1n,S);
  A(z.pow(2).cmp(rad)<=0&&zp.pow(2).cmp(rad)>0&&q(1,S).cmp(eps.div(100))<=0,"exact dyadic positive square-root bracket");counterRootBrackets++;
  let Wf=q(1).sub(ys[j].pow(2)).sub(z.pow(2));A(Wf.cmp(0)>0&&Wf.cmp(a.pow(2))<0,"actual rational unit-ball fine width smaller than fine gap");counterFineWidthChecks++;
  zz.push(z);
 }
 let full=qq<=32,queries=[],seen=new Set();
 for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){let key=i+"/"+j;A(!seen.has(key),"designated pair distinct");seen.add(key);if(full)queries.push([i,j])}
 if(!full){for(let k=0;k<(qq===64?128:32);k++)queries.push([1+rand(qq),1+rand(qq)]);queries.push([1,1],[qq,qq],[1,qq],[qq,1])}
 let N=2*(qq+2),distinct=new Set(),maxBits=0,minMargin=null;
 for(let [i,j] of queries){let c=v(xs[i],ys[j],zz[j-1]),Wc=q(1).sub(xs[i].pow(2)).sub(q(1).sub(zz[j-1]).pow(2));
  A(Wc.cmp(s.pow(2).div(20))>0&&Wc.cmp(s.pow(2).div(3))<0,"actual rational unit-ball coarse width within constant fraction of gap");counterCoarseWidthChecks++;
  let H=[];
  for(let k=0;k<=qq+1;k++)for(let side=0;side<2;side++){
    let p=side===0?v(xs[k],0,0):v(0,ys[k],1),power=d2(p,c).sub(1),hit=side===0?k===i:k===j;
    A(power.cmp(0)!==0&&(power.cmp(0)<0)===hit,"actual strict unit-ball cross-pair trace including all padding labels");counterActualPowerChecks++;
    if(hit){H.push(side+"/"+k);counterStrictHits++}else counterStrictMisses++;
    if(minMargin===null||power.abs().cmp(minMargin)<0)minMargin=power.abs();
    for(let z of p)maxBits=Math.max(maxBits,abs(z.a).toString(2).length,z.b.toString(2).length);
  }
  for(let z of c)maxBits=Math.max(maxBits,abs(z.a).toString(2).length,z.b.toString(2).length);
  A(H.length===2,"exactly two target hits");distinct.add(H.join(","));counterActualPairChecks++;
 }
 counterBanks.push({q:qq,N,totalTruePairs:qq*qq,actualQueriesChecked:queries.length,distinctActualPairs:distinct.size,globalGapRatio:s.div(a).str(),maxRationalBitLength:maxBits,minStrictMargin:minMargin.str()});
}
const result={regularQueries,actualSingletonPowers,actualWidthChecks,smallHBranches,largeHBranches,affineRelationChecks,exactRadiusTangencyChecks,midpointCorrectionChecks,physicalCenterDisplacementChecks,rootDifferenceChecks,extremeAngleChecks,counterBanks,counterRootBrackets,counterFineWidthChecks,counterCoarseWidthChecks,counterActualPowerChecks,counterActualPairChecks,counterStrictHits,counterStrictMisses};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
