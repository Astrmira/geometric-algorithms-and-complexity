"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b);
let seed=932357,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
function carrier(l,qq){
 let k=B(l),D=q(1n+k*k),aa=q(1n-k*k),bb=q(2n*k),u=v(aa.div(D),bb.div(D),0,0),p=v(0,0,aa.pow(2).sub(bb.pow(2)).neg().div(D.pow(2).mul(4)),aa.mul(bb).neg().div(D.pow(2).mul(2)));
 let m0=Number(aa.mul(qq).add(bb).a),m1=Number(aa.add(bb.mul(qq)).a);
 return {l,D,aa,bb,u,p,m0,m1,n:m1-m0+1,t0:q(m0).div(D),t1:q(m1).div(D),delta:q(1).div(D)};
}
const physical=(L,m)=>add(L.p,scale(L.u,q(m).div(L.D)));
function finiteDiff(vals,d){let V=vals;for(let i=0;i<=d;i++)V=V.slice(1).map((z,j)=>z.sub(V[j]));return V.every(z=>z.eq(0))}
let controls=[],degreeChecks=0,polyExceptionalChecks=0,nearPoleRemoved=0,denominatorChecks=0,actualDifferenceChecks=0,effectiveScaleChecks=0,actualGapBounds=0,crossPoleChecks=0,removedLabelDegreeChecks=0,remainingTraceChecks=0,remainingPairChecks=0,largeCoeffControls=0,maxRemovedCarriers=0;
for(let kind=0;kind<12;kind++){
 let rr=12+kind,qq=5+kind%4,LL=range(rr).map(i=>carrier(i+1,qq)),eps=dyad(50+kind*70),huge=q(1).div(eps),M,a,b,beta;
 if(kind%4===0){
  // Affine projection nearly collapses one horizontal carrier direction.
  let u=LL[(kind+2)%rr].u;
  M=[v(u[1].neg(),u[0],q(1,7),q(1,13)),v(eps.mul(u[0]),eps.mul(u[1]),q(1),q(-1,3)),v(q(0),q(0),q(1,2),q(1,5))];a=v(0,0,0);b=v(0,0,0,0);beta=q(1);
 }else if(kind%4===1){
  // A pole within 2^-k of one particular stock label.
  M=[v(1,2,3,5),v(2,1,7,3),v(3,5,1,2)];a=v(eps,1,2);b=v(1,3,2,5);
  let L=LL[(kind+3)%rr],m=Math.floor((L.m0+L.m1)/2);beta=dot(b,physical(L,m)).neg().add(eps);
 }else if(kind%4===2){
  // Entire one carrier has extremely small nonzero denominator; all offsets real-rational.
  M=[v(1,0,1,2),v(0,1,3,2),v(2,3,1,0)];a=v(1,2,3);b=v(0,0,1,3);
  beta=dot(b,LL[(kind+4)%rr].p).neg().add(eps);
 }else{
  // General severe scaling; one nearly-zero and one huge linear coefficient.
  M=[v(huge,1,2,eps),v(eps,3,huge,2),v(1,eps,2,huge)];a=v(0,huge,eps);b=v(1,eps,3,huge);
  let L=LL[(kind+5)%rr],m=L.m0+1;beta=dot(b,physical(L,m)).neg().add(eps);
 }
 let data=[];
 function evalf(x){let d=dot(b,x).add(beta);A(!d.eq(0),"finite projected label");return scale(add(M.map(row=>dot(row,x)),a),q(1).div(d))}
 for(let L of LL){
  let U=M.map(row=>dot(row,L.u)),V=add(M.map(row=>dot(row,L.p)),a),alpha=dot(b,L.u),gamma=dot(b,L.p).add(beta),W=sub(scale(U,gamma),scale(V,alpha)),d0=alpha.mul(L.t0).add(gamma),d1=alpha.mul(L.t1).add(gamma),S=maxQ([d0.abs(),d1.abs()]);
  A(norm(W).cmp(0)>0&&S.cmp(0)>0,"noncollapsed finite line");
  let WP=scale(W,L.D.pow(3).mul(4)),P0=d0.mul(L.D.pow(2)).mul(4),P1=d1.mul(L.D.pow(2)).mul(4);
  data.push({...L,U,V,alpha,gamma,W,d0,d1,S,WP,P0,P1});
 }
 for(let j=0;j<3;j++){A(finiteDiff(data.map(L=>L.WP[j]),6),"cleared W coordinate is degree <=6");degreeChecks++}
 for(let key of ["P0","P1"]){A(finiteDiff(data.map(L=>L[key]),4),"cleared endpoint denominator is degree <=4");degreeChecks++}
 let Pw=q(0),jj=0;for(let L of data)for(let j=0;j<3;j++)if(L.WP[j].abs().cmp(Pw)>0){Pw=L.WP[j].abs();jj=j}
 let Ps=q(0),kk="P0";for(let L of data)for(let k of ["P0","P1"])if(L[k].abs().cmp(Ps)>0){Ps=L[k].abs();kk=k}
 let dropW=data.filter(L=>L.WP[jj].abs().mul(q(14n*B(rr)**6n)).cmp(Pw)<0),dropS=data.filter(L=>L[kk].abs().mul(q(10n*B(rr)**4n)).cmp(Ps)<0);
 A(dropW.length<=6&&dropS.length<=4,"exact exceptional polynomial evaluation count");polyExceptionalChecks+=2;
 let dropped=new Set([...dropW,...dropS].map(L=>L.l)),good=data.filter(L=>!dropped.has(L.l));
 A(good.length>=rr-10,"at most ten exceptional lines");maxRemovedCarriers=Math.max(maxRemovedCarriers,dropped.size);
 let allG2=[],poleLabels=new Map(),sampleN=0;
 for(let L of good){
  let D=[];
  for(let m=L.m0;m<=L.m1;m++){let dt=L.alpha.mul(q(m).div(L.D)).add(L.gamma);A(!dt.eq(0),"actual nonzero label denominator");A(dt.abs().cmp(L.S)<=0,"endpoint maximum denominator");D.push({m,dt});denominatorChecks++}
  let bad=D.filter(x=>x.dt.abs().mul(4*L.n).cmp(L.S)<0),keep=D.filter(x=>x.dt.abs().mul(4*L.n).cmp(L.S)>=0);
  A(bad.length<=2&&keep.length>=L.n-2,"near-pole delete at most two");nearPoleRemoved+=bad.length;poleLabels.set(L.l,new Set(bad.map(x=>x.m)));
  let G2=L.delta.pow(2).mul(norm(L.W)).div(L.S.pow(4));allG2.push(G2);sampleN+=keep.length;
  let pairs=[];for(let k=0;k<12;k++){let i=rand(keep.length),j=rand(keep.length);if(i!==j)pairs.push([keep[i],keep[j]])}pairs.push([keep[0],keep.at(-1)]);
  let signs=[...new Set(keep.map(x=>x.dt.cmp(0)))];if(signs.length===2){pairs.push([keep.find(x=>x.dt.cmp(0)<0),keep.find(x=>x.dt.cmp(0)>0)]);crossPoleChecks++}
  for(let [x,y] of pairs){let fx=evalf(physical(L,x.m)),fy=evalf(physical(L,y.m)),d=sub(fy,fx),scalar=q(y.m-x.m).div(L.D).div(x.dt.mul(y.dt)),expected=scale(L.W,scalar);A(vecEq(d,expected),"exact projected Euclidean difference including pole separation");actualDifferenceChecks++;
    let d2=norm(d);A(d2.cmp(G2)>=0&&d2.cmp(G2.mul(q(256n*B(L.n)**6n)))<=0,"all actual sampled projected pair gaps within polynomial single-line bounds");actualGapBounds++;
  }
 }
 let minG2=minQ(allG2),maxG2=maxQ(allG2),bound=q(6250000n*B(rr)**60n);
 A(maxG2.div(minG2).cmp(bound)<=0,"effective cross-line gap scale ratio polynomial, independent of coefficients");effectiveScaleChecks++;
 // Exact count of original grid traces retained after pole-label deletions.
 let badQ=0,seen=new Set(),pairs=new Set();
 for(let [l,H] of poleLabels)for(let m of H){
  let L=LL[l-1],count=0;for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++)if(L.aa.mul(i).add(L.bb.mul(j)).eq(m))count++;
  A(count<=qq,"one deleted label used in at most q designated traces");removedLabelDegreeChecks++;
 }
 for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){
  let H=good.map(L=>Number(L.aa.mul(i).add(L.bb.mul(j)).a));if(H.some((m,k)=>poleLabels.get(good[k].l).has(m))){badQ++;continue}
  let sig=H.join(",");A(!seen.has(sig),"retained original designated tuple distinct after discarding carriers");seen.add(sig);remainingTraceChecks++;
  for(let k=0;k<H.length;k++)for(let l=k+1;l<H.length;l++){let key=k+"/"+l+"/"+H[k]+"/"+H[l];A(!pairs.has(key),"retained original pair codegree one");pairs.add(key);remainingPairChecks++}
 }
 A(badQ<=2*rr*qq&&seen.size===qq*qq-badQ,"only O(rq) queries discarded");
 if(kind%4===3||kind%4===1||kind%4===2)largeCoeffControls++;
 controls.push({kind,q:qq,r:rr,coefficientExponent:50+kind*70,good:good.length,exceptional:dropped.size,removedLabels:Array.from(poleLabels.values()).reduce((s,H)=>s+H.size,0),retainedN:sampleN,retainedTraces:seen.size,crossLineRatioSquaredLog2Upper:maxG2.div(minG2).a.toString(2).length-maxG2.div(minG2).b.toString(2).length+1});
}
const result={controls,degreeChecks,polyExceptionalChecks,nearPoleRemoved,denominatorChecks,actualDifferenceChecks,effectiveScaleChecks,actualGapBounds,crossPoleChecks,removedLabelDegreeChecks,remainingTraceChecks,remainingPairChecks,largeCoeffControls,maxRemovedCarriers};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
