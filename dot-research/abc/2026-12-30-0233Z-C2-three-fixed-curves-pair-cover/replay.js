"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

let liftSphereChecks=0,actualPowerLiftChecks=0,tangentLiftChecks=0,capDerivativeChecks=0,noncoplanarLiftChecks=0;
function lift(x){let r2=norm(x),den=q(1).add(r2),y=v(...scale(x,q(2).div(den)),r2.sub(1).div(den));A(norm(y).eq(1),'exact sphere lift on S3');liftSphereChecks++;return y}
function liftD(x,dx){let r2=norm(x),den=q(1).add(r2),dp=dot(x,dx).mul(2);return v(...scale(sub(scale(dx,den),scale(x,dp)),q(2).div(den.pow(2))),dp.mul(2).div(den.pow(2)))}
function cap(c,b2){let a=norm(c).sub(b2);return {n:v(...c,a.sub(1).div(2)),k:a.add(1).div(2)}}
function check(x,y,c,b2,cap0){let pw=d2(x,c).sub(b2),cp=cap0.k.sub(dot(cap0.n,y));A(cp.mul(q(1).add(norm(x))).eq(pw),'every true R3 squared power equals normalized S3 affine cap score');actualPowerLiftChecks++;return pw}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
function unit(t){let den=q(1).add(t.pow(2));return v(q(1).sub(t.pow(2)).div(den),t.mul(2).div(den),0)}
function unitD(t){let den=q(1).add(t.pow(2)).pow(2);return v(t.mul(-4).div(den),q(1).sub(t.pow(2)).mul(2).div(den),0)}
let curvedBanks=[],curvedActualContacts=0,curvedActualPowers=0,curvedQueries=0;
for(let n of [4,8,16,32,64]){
 let h=q(1,n),eps=h.pow(2).div(10),stock=[],rs=[q(6,5),q(6,5),q(1)],zs=[q(-3,5),q(3,5),q(0)];
 for(let j=0;j<=n;j++){let t=q(j,n).sub(q(1,2)),u=unit(t),du=unitD(t);for(let side=0;side<3;side++){let p=add(scale(u,rs[side]),v(0,0,zs[side])),dp=scale(du,rs[side]);stock.push({j,side,p,dp,y:lift(p),dy:liftD(p,dp)})}}
 A(rank(stock.map(a=>[...a.y,q(1)]))===5,'three lifted curved arcs genuinely not together in affine hyperplane');noncoplanarLiftChecks++;
 for(let j=0;j<=n;j++){
  let t=q(j,n).sub(q(1,2)),u=unit(t),du=unitD(t),c0=scale(u,q(2)),ct=cap(c0,q(1)),nD=v(...scale(du,q(2)),0),c=scale(u,q(2).sub(eps)),cp=cap(c,q(1)),hits=[];
  for(let a of stock){if(a.j===j){
    A(d2(a.p,c0).eq(1)&&ct.k.eq(dot(ct.n,a.y)),'actual three contacts on one physical unit sphere and S3 affine cap');curvedActualContacts++;
    A(dot(ct.n,a.dy).eq(0),'exact lifted arc derivative tangent to affine cap');tangentLiftChecks++;
    A(dot(nD,a.y).eq(0),'actual cap normal derivative has common level derivative zero');capDerivativeChecks++;
   }
   let pw=check(a.p,a.y,c,q(1),cp);
   A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===(a.j===j),'actual strict singleton triple on three curved arcs');curvedActualPowers++;if(pw.cmp(0)<0)hits.push(a);
  }
  A(hits.length===3&&new Set(hits.map(a=>a.side)).size===3,'real strict one label on each curved carrier');curvedQueries++;
 }
 curvedBanks.push({n,N:stock.length,strictTriples:n+1});
}
function sph(t,side){let x=q(1).add(t.pow(2)),y=t,den=q(1).add(x.pow(2)).add(y.pow(2)),D=x.mul(t).mul(4).add(t.mul(2));
 let p=v(x.mul(2).div(den),y.mul(2).div(den),q(2).div(den).sub(1));
 let dp=v(t.mul(4).mul(den).sub(x.mul(2).mul(D)).div(den.pow(2)),den.mul(2).sub(y.mul(2).mul(D)).div(den.pow(2)),D.mul(-2).div(den.pow(2)));
 for(let k=0;k<side;k++){p=v(p[1].neg(),p[0],p[2]);dp=v(dp[1].neg(),dp[0],dp[2])}return {p,dp};
}
let twoContainedBanks=[],twoContainedRankChecks=0,twoContainedExactContacts=0,twoContainedActualPowers=0,twoContainedQueries=0;
let commonSphereBanks=[],commonSpherePowers=0,commonSphereRestrictedChecks=0,commonSphereQueries=0,commonSphereRankChecks=0;
for(let n of [2,4,8,16,32,64]){
 let h=q(1,8*n),both=[],all3=[];
 for(let j=-n;j<=n;j++){
  let t=h.mul(j);
  for(let side=0;side<3;side++){
   let a=sph(t,side);A(norm(a.p).eq(1)&&dot(a.p,a.dp).eq(0),'true contained original unit-sphere arc');
   all3.push({j,side,...a,y:lift(a.p)});if(side<2)both.push({j,side,...a,y:lift(a.p)});
  }
  let p=v(t,0,q(1).add(t.pow(2))),dp=v(1,0,t.mul(2));both.push({j,side:2,p,dp,y:lift(p)});
 }
 A(rank(both.filter(a=>a.side<2).map(a=>[...a.y,q(1)]))===4,'joint two contained arcs span unique affine hyperplane');twoContainedRankChecks++;
 A(rank(both.map(a=>[...a.y,q(1)]))===5,'third lifted arc not contained in that or any common hyperplane');twoContainedRankChecks++;
 A(rank(all3.map(a=>[...a.y,q(1)]))===4,'three arcs jointly on S3 section sphere');commonSphereRankChecks++;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){A(rank(all3.filter(a=>a.side===i||a.side===j).map(a=>[...a.y,q(1)]))===4,'two fixed arcs on section sphere not a common circle');commonSphereRankChecks++}
 let z0=cap(v(0,0,0),q(1));
 for(let a of both){let pw=check(a.p,a.y,v(0,0,0),q(1),z0);
  if(a.side<2)A(pw.eq(0),'whole first two true arcs on sphere on exact cap boundary');else A(pw.eq(0)===(a.j===0),'third true curve contacts unique point on limiting sphere');
  if(pw.eq(0)){A(dot(z0.n,liftD(a.p,a.dp)).eq(0),'tangent contact at contained and unique noncontained arc');tangentLiftChecks++;twoContainedExactContacts++}
 }
 for(let extra of [0,20,80,200]){
  let eps=h.pow(2).div(64).mul(dyad(extra)),c=v(eps.pow(2),eps.pow(2),eps),cp=cap(c,q(1)),hits=0;
  for(let a of both){let pw=check(a.p,a.y,c,q(1),cp);A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===(a.j===0),'strict three-curve singleton triple near two-contained cap degeneracy');twoContainedActualPowers++;if(pw.cmp(0)<0)hits++}
  A(hits===3,'exactly three strict singleton hits');twoContainedQueries++;
  let eta=h.pow(2).div(2),c2=v(0,0,eps),b2=q(1).add(eps.pow(2)).add(eps.mul(eta).mul(2)),cp2=cap(c2,b2),H=0;
  for(let a of all3){let pw=check(a.p,a.y,c2,b2,cp2);A(a.y[3].eq(0)&&pw.eq(eps.mul(-2).mul(a.p[2].add(eta))),'exact restricted S2 affine cap score on common sphere');commonSphereRestrictedChecks++;
   A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===(a.j===0),'strict singleton triple on common sphere with variable radius');commonSpherePowers++;if(pw.cmp(0)<0)H++
  }
  A(H===3,'exactly three strict hits on common sphere');commonSphereQueries++;
 }
 twoContainedBanks.push({n,N:both.length,extremeRelativeBits:200});commonSphereBanks.push({n,N:all3.length,extremeRelativeBits:200});
}
let planeBanks=[],planePowers=0,planeQueries=0,planeLimitChecks=0,tangentPlaneChecks=0;
for(let n of [2,4,8,16,32,64]){
 let h=q(1,8*n),stock=[];
 for(let j=-n;j<=n;j++){let t=h.mul(j);for(let i=-1;i<=1;i++){let p=v(i,t,t.pow(2)),dp=v(0,1,t.mul(2));stock.push({j,i,p,dp,y:lift(p)})}}
 for(let a of stock){A(a.y[2].cmp(0)>=0&&a.y[2].eq(0)===(a.j===0),'actual common limiting physical plane z=0 touches precisely three points in S3');planeLimitChecks++;if(a.j===0){A(liftD(a.p,a.dp)[2].eq(0),'actual equal-score tangent in limiting plane');tangentPlaneChecks++}}
 for(let extra of [0,20,80,200]){
  let M=q(2).div(h.pow(2)).div(dyad(extra)),c=v(0,0,M.neg()),b2=M.pow(2).add(2),cp=cap(c,b2),H=0;
  A(cp.n[2].eq(M.neg())&&cp.k.eq(q(-1,2))&&cp.n[3].eq(q(-3,2)),'actual arbitrary large ordinary ball has coefficients converging after scale to plane cap normal');
  for(let a of stock){let pw=check(a.p,a.y,c,b2,cp);A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===(a.j===0),'actual strict singleton triple witnessed by arbitrarily large real R3 ball');planePowers++;if(pw.cmp(0)<0)H++}
  A(H===3,'exactly three strict hits at near plane');planeQueries++;
 }
 planeBanks.push({n,N:stock.length,extremeRadiusRelativeBits:200});
}
const result={curvedBanks,curvedActualContacts,curvedActualPowers,curvedQueries,twoContainedBanks,twoContainedRankChecks,twoContainedExactContacts,twoContainedActualPowers,twoContainedQueries,commonSphereBanks,commonSpherePowers,commonSphereRestrictedChecks,commonSphereQueries,commonSphereRankChecks,planeBanks,planePowers,planeQueries,planeLimitChecks,tangentPlaneChecks,liftSphereChecks,actualPowerLiftChecks,tangentLiftChecks,capDerivativeChecks,noncoplanarLiftChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
