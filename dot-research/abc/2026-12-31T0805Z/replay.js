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
let seed=974429,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let pairBanks=[],pairCenters=0,pairProjectionChecks=0,pairEquidistanceChecks=0,pairSquaredDistanceChecks=0,pairOpenPowerChecks=0,pairPolynomialChecks=0,pairUniqueTraceChecks=0,strictlyPositiveRadii=0,normalSlopeChecks=0;
for(let ki=0;ki<12;ki++){
 let u1=ki===0?v(1,0,0):dir(q(ki+1,13),q(ki*ki+1,53)),u2=ki===0?v(0,1,0):dir(q(2*ki+3,17),q(3*ki+2,19));
 let L1=line(v(q(ki,7),q(2*ki-3,9),q(ki+1,2)),u1),L2=line(v(q(ki+1,3),q(ki-3,5),q(ki+2,2)),u2);
 let n=cross(u1,u2);
 if(norm(n).eq(0))continue;
 if(dot(sub(L1.a,L2.a),n).eq(0))L2=line(add(L2.a,n),u2);
 let normal=dot(sub(L1.a,L2.a),n);A(!normal.eq(0),"genuinely skew");
 let tt=range(8+ki).map(j=>q(j*j-ki,13).add(q(1,1n<<B(40+j)))),ss=range(7+ki).map(j=>q(j*j+j-ki,11).neg().add(q(1,1n<<B(30+j))));
 let P=tt.map(t=>add(L1.a,scale(u1,t))),Qp=ss.map(t=>add(L2.a,scale(u2,t))),seen=new Set(),cos=dot(u1,u2),den=q(1).sub(cos.pow(2));
 A(den.cmp(0)>0,"nonparallel angle");
 for(let i=0;i<P.length;i++)for(let j=0;j<Qp.length;j++){
  let a=tt[i],b=ss[j],c0=add(scale(u1,a.sub(cos.mul(b)).div(den)),scale(u2,b.sub(cos.mul(a)).div(den)));
  let lam=f(c0,L1,L2).div(normal.mul(2)),c=add(c0,scale(n,lam)),r2=dist(c,L1);
  A(vecEq(proj(c,L1),P[i])&&vecEq(proj(c,L2),Qp[j]),"two prescribed projections");pairProjectionChecks+=2;
  A(r2.eq(dist(c,L2))&&r2.cmp(0)>0,"common strictly positive radius");pairEquidistanceChecks++;strictlyPositiveRadii++;
  A(f(c,L1,L2).eq(explicitF(c,L1,L2)),"same exact distance polynomial");pairPolynomialChecks++;
  A(f(add(c,n),L1,L2).eq(normal.mul(-2)),"nonzero constant normal slope");normalSlopeChecks++;
  let outside=null,points=[...P,...Qp],chosen=[i,P.length+j];
  for(let k=0;k<points.length;k++){
    let d0=norm(sub(points[k],c)).sub(r2);
    if(chosen.includes(k))A(d0.eq(0),"designated sphere contacts");
    else{A(d0.cmp(0)>0,"every other exact point is strictly outside");if(outside===null||d0.cmp(outside)<0)outside=d0}
    pairSquaredDistanceChecks++;
  }
  let newr2=r2.add(outside.div(2)),H=[];
  for(let k=0;k<points.length;k++){let cmp=norm(sub(points[k],c)).sub(newr2).cmp(0);A(cmp!==0&&(cmp<0)===chosen.includes(k),"actual inflated strict open trace");if(cmp<0)H.push(k);pairOpenPowerChecks++}
  let sig=H.join(",");A(!seen.has(sig),"distinct across-line two-point trace");seen.add(sig);pairUniqueTraceChecks++;pairCenters++;
 }
 pairBanks.push({N:P.length+Qp.length,G:[P.length,Qp.length],actualOpenPairTraces:seen.size});
}
let mirrorBanks=0,mirrorCoefficients=0,mirrorPowerChecks=0,mirrorChoiceChecks=0,frobChecks=0;
const mirror=a=>[a[0],a[1],a[2].neg()];
for(let k=0;k<66;k++){
 let u=k%11===0?v(0,0,1):k%11===1?v(1,0,0):dir(q(k+1,17),q(k*k+2,71));
 let L=line(v(q(rand(31)-15,7),q(rand(21)-10,5),q(rand(31)-15,11)),u),M={a:mirror(L.a),u:mirror(L.u)};
 for(let j=0;j<25;j++){let p=v(q(rand(57)-28,9),q(rand(45)-22,7),0);A(dist(p,L).eq(dist(p,M)),"mirror distance restricted to plane");mirrorPowerChecks++}
 let S=new Set();
 // Exhaust all signs consistent with the recovered horizontal projector and foot coefficients.
 for(let eps of [-1,1])for(let su of [-1,1])for(let sa of [-1,1]){
   let U=[L.u[0].mul(eps),L.u[1].mul(eps),L.u[2].mul(su)],aa=[L.a[0],L.a[1],L.a[2].mul(sa)];
   if(!dot(aa,U).eq(0))continue;A(norm(U).eq(1)&&norm(aa).eq(norm(L.a)),"norm recovered");
   let first=U.find(z=>!z.eq(0));if(first.cmp(0)<0)U=scale(U,q(-1));
   S.add([aa.map(z=>z.str()).join(","),U.map(z=>z.str()).join(",")].join("/"));
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){A(U[i].mul(U[j]).eq(L.u[i].mul(L.u[j])),"equal horizontal rank-one coefficient");mirrorCoefficients++}
 }
 A(S.size>=1&&S.size<=2,"at most two possible lines from exact restricted polynomial");mirrorChoiceChecks+=S.size;mirrorBanks++;
 let V=dir(q(k+3,23),q(k+4,27));
 if(dot(u,V).abs().eq(1))continue;
 let p1=u.flatMap(x=>u.map(y=>x.mul(y))),p2=V.flatMap(x=>V.map(y=>x.mul(y))),delta=sub(p2,p1);
 for(let lambda of [q(-3),q(-1,4),q(0),q(1,3),q(1),q(9,7),q(4)]){
  let z=add(p1,scale(delta,lambda)),e=q(1).sub(lambda.mul(q(1).sub(lambda)).mul(norm(delta)));
  A(norm(z).eq(e)&&norm(z).eq(1)===(lambda.eq(0)||lambda.eq(1)),"Frobenius chord excludes third line projector");frobChecks++;
 }
}
let curveBanks=[],curveQueryChecks=0,curveTrueTangencies=0,curvePhysicalPowers=0,curveTangencyPowerChecks=0,curveOpenClosedChecks=0,curveInflationChecks=0,curveSignPatternBounds=0,curveDistancePolynomialChecks=0;
const ex=v(1,0,0),ey=v(0,1,0),ez=v(0,0,1);
for(let kind=0;kind<8;kind++){
 let LL=[],C,deg;
 if(kind===0||kind===1){let d=q(kind+1,2),b=q(kind+2,3);
  LL=[line(v(0,0,0),ex),line(v(0,0,d),ey),line(v(0,b.mul(2),0),ex)];
  C=t=>v(t,b,t.pow(2).sub(b.pow(2)).add(d.pow(2)).div(d.mul(2)));deg=2;
 }else if(kind===2||kind===3){
  let d=q(kind+1,3),c0=v(0,0,d.div(2)),w=v(1,1,0);
  LL=[line(v(0,0,0),ex),line(v(0,0,d),ey)];
  for(let u of [v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3))]){
   A(norm(u).eq(1)&&dot(u,w).eq(1)&&norm(cross(u,w)).eq(1),"rational directions on circle around center axis");
   LL.push(line(add(c0,scale(cross(u,w),d.div(2))),u));
  }
  C=t=>add(c0,scale(w,t));deg=1;
 }else if(kind===4||kind===5){
  LL=[line(v(0,0,0),ex),line(v(0,0,0),ey),line(v(1,0,0),ez)];C=t=>v(t,t,t.sub(1).mul(kind===4?1:-1));deg=1;
 }else{
  let d=q(kind-4,2);LL=[line(v(0,0,0),ez),line(v(d.mul(2),0,0),ez),line(v(0,d.mul(2),0),ez)];C=t=>v(d,d,t);deg=1;
 }
 let P=[],keys=new Set();
 function addPoint(p){let k=p.map(x=>x.str()).join(",");if(!keys.has(k)){keys.add(k);P.push(p)}}
 for(let j=-5;j<=5;j++){let c=C(q(j,3));for(let L of LL)addPoint(proj(c,L))}
 for(let j=0;j<50;j++)addPoint(v(q(rand(41)-20,11),q(rand(35)-17,13),q(rand(39)-19,7)));
 let allSigns=new Set(),allOpen=new Set(),allClosed=new Set();
 for(let j=-65;j<=65;j++){
  let t=q(j,39),c=C(t),r2=dist(c,LL[0]);if(r2.cmp(0)<=0)continue;curveQueryChecks++;
  for(let L of LL){
    A(dist(c,L).eq(r2),"actual triple-or-more tangent center");curveTrueTangencies++;
    let projection=proj(c,L);A(norm(sub(projection,c)).eq(r2),"true tangent point power zero");curveTangencyPowerChecks++;
    A(f(c,LL[0],L).eq(explicitF(c,LL[0],L)),"radical equality formula");curveDistancePolynomialChecks++;
  }
  let S=[],H=[],K=[],gap=null;
  for(let i=0;i<P.length;i++){let pwr=norm(sub(P[i],c)).sub(r2),cmp=pwr.cmp(0);curvePhysicalPowers++;S.push(cmp);if(cmp<0)H.push(i);if(cmp<=0)K.push(i);else if(gap===null||pwr.cmp(gap)<0)gap=pwr;}
  allSigns.add(S.join(","));allOpen.add(H.join(","));allClosed.add(K.join(","));
  A(H.every(i=>K.includes(i)),"open trace contained in closed");curveOpenClosedChecks++;
  let r3=r2.add(gap===null?q(1):gap.div(2));for(let i=0;i<P.length;i++){let cmp=norm(sub(P[i],c)).sub(r3).cmp(0);A((cmp<0)===K.includes(i)&&cmp!==0,"closed tangent trace has strict actual open-ball inflation");curveInflationChecks++}
 }
 A(allSigns.size<=4*deg*P.length+1,"sign vector bound on one-dimensional center polynomial");curveSignPatternBounds++;
 curveBanks.push({kind,lines:LL.length,N:P.length,centerDegree:deg,strictSignVectors:allSigns.size,openTraces:allOpen.size,closedTraces:allClosed.size});
}
const result={pairBanks,pairCenters,pairProjectionChecks,pairEquidistanceChecks,pairSquaredDistanceChecks,pairOpenPowerChecks,pairPolynomialChecks,pairUniqueTraceChecks,strictlyPositiveRadii,normalSlopeChecks,mirrorBanks,mirrorCoefficients,mirrorPowerChecks,mirrorChoiceChecks,frobChecks,curveBanks,curveQueryChecks,curveTrueTangencies,curvePhysicalPowers,curveTangencyPowerChecks,curveOpenClosedChecks,curveInflationChecks,curveSignPatternBounds,curveDistancePolynomialChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
