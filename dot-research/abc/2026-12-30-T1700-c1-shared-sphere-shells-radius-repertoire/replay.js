"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}



let res={allHemisphereRays:0,strictHemisphereSigns:0,unitDirectionChecks:0,rationalCovectorChecks:0,allBallInteriorChecks:0,fixedRadiusInteriorChecks:0,physicalUpperPowerChecks:0,sphericalCapIdentityChecks:0,lowerBanks:[],upperBanks:[],strictLowerPhysicalQueries:0,strictLowerPhysicalPowers:0,exactUnitShellChecks:0,scaledNegativeMarginChecks:0,sharedRadiusChecks:0,copyIsolationChecks:0,actualHeightChecks:0};
function hemispheres(D){
 let n=D.length,H=new Map(),FULL=(1<<n)-1;
 for(let [i,j] of comb(n,2)){let c=cross(D[i],D[j]);A(!norm(c).eq(0),'generic hemisphere ray');let aa=norm(D[i]),bb=dot(D[i],D[j]),cc=norm(D[j]),dd=aa.mul(cc).sub(bb.pow(2));A(dd.cmp(0)>0,'positive Gram determinant');
   for(let sg of [-1,1])for(let si of [-1,1])for(let sj of [-1,1]){let ray=scale(c,q(sg)),w=add(scale(D[i],cc.mul(si).sub(bb.mul(sj)).div(dd)),scale(D[j],aa.mul(sj).sub(bb.mul(si)).div(dd))),g=add(ray,scale(w,dyad(24))),mask=0;A(dot(w,D[i]).eq(si)&&dot(w,D[j]).eq(sj),'exact two boundary direction perturbation');
    for(let k=0;k<n;k++){let x=dot(g,D[k]),base=dot(ray,D[k]);A(x.cmp(0)!==0&&(k===i?x.cmp(0)===si:k===j?x.cmp(0)===sj:x.cmp(0)===base.cmp(0)),'strict hemisphere ray side perturbation exact');res.strictHemisphereSigns++;if(x.cmp(0)<0)mask|=1<<k}
    if(!H.has(mask))H.set(mask,g);res.allHemisphereRays++;
   }
 }
 A(H.size===n*(n-1)+2,'complete generic origin hemisphere traces');return H
}



function smallCircle(y){let d=q(1).add(y.pow(2));let u=v(q(3,5).mul(y).mul(2).div(d),q(3,5).mul(q(1).sub(y.pow(2))).div(d),q(4,5));A(norm(u).eq(1),'exact rational small-circle unit sphere direction');return u}
function isqrt(n){if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function rationalUnit(g,K0){
 let sg=g[2].cmp(0)<0?-1:1,G=scale(g,q(sg)),N=norm(G),K=K0,den=1n<<B(K),L=q(isqrt((N.a<<(2n*B(K)))/N.b),den),rr=L.add(G[2]),P=G.slice(0,2).map(x=>{let a=x.div(rr);return q((a.a*den)/a.b,den)}),dd=q(1).add(norm(P)),u=scale(v(P[0].mul(2).div(dd),P[1].mul(2).div(dd),q(2).div(dd).sub(1)),q(sg));A(norm(u).eq(1),'exact rational stereographic unit query direction');res.unitDirectionChecks++;return u
}
const bit=x=>Math.max(bitlen(x.a),bitlen(x.b));
function powSign(A,B0,C){let v=A.a*B0.b*C.b+B0.a*C.a*A.b;return v<0n?-1:v>0n?1:0}
let baseY=[3,1,5,2,6,4],nb=baseY.length,w=2,baseTests=[[0,2,1,4],[0,3,3,6],[1,4,1,4],[1,5,4,6],[2,5,2,5],[0,1,1,3],[3,5,2,6]],s=dyad(24);
for(let copies of [2,8,32,64]){
 let q0=q(1,4*copies),meta=[],D=[],P=[],pointHeight=0,queryHeight=0;
 for(let x=0;x<nb;x++)for(let j=0;j<copies;j++)for(let k=0;k<w;k++){
  let u=q(baseY[x],nb+1).add(q(k,1000)),a=q(j,copies).add(q0),y=a.add(q0.mul(u)),d=smallCircle(y),rho=s.pow(2*(x+1)),pos=scale(d,rho);meta.push({x,j,k,y,u,rho});D.push(d);P.push(pos);A(norm(pos).eq(rho.pow(2)),'all actual site labels on shared exact sphere-shell radius');res.exactUnitShellChecks++;for(let t of pos)pointHeight=Math.max(pointHeight,bit(t));}
 let radiusList=new Map(),thisQ=0;const n=P.length;
 for(let [a,b,lo,hi] of baseTests){let l0=q(lo*2-1,2*(nb+1)),h0=q(hi*2+1,2*(nb+1)),R_a=q(1).div(q0.pow(2)).mul(s.pow(2*(a+1)-1)),z=q0.pow(2).mul(s.pow(2*(b+1)+1)).div(2),D0=s.pow(2*(a+1+b+1)).add(q0.pow(4).mul(s.pow(4*(b+1)+2)).div(4)),mag=R_a.add(z).mul(2),shared=R_a.str();
  A(D0.eq(R_a.add(z).pow(2).sub(R_a.pow(2))),'same prescribed radius actual power constant formula');if(radiusList.has(a))A(radiusList.get(a)===shared,'all witness intervals with common x-left shell share radius');else radiusList.set(a,shared);
  let scales=Array.from({length:nb},(_,x)=>{let rho=s.pow(2*(x+1));return {A:D0.add(rho.pow(2)),B0:mag.mul(rho)}});
  for(let j=0;j<copies;j++){
   let shift=q(j,copies).add(q0),l=shift.add(q0.mul(l0)),h=shift.add(q0.mul(h0)),AA=q(1).div(q0.pow(2)),BB=l.add(h).mul(AA).neg(),CC=l.mul(h).mul(AA),g=v(BB.div(q(6,5)),CC.sub(AA).div(q(6,5)),CC.add(AA).div(q(8,5))),unit=rationalUnit(g,Math.ceil(Math.log2(copies+1))*2+50),center=scale(unit,R_a.add(z).neg());
   for(let t of [...center,R_a])queryHeight=Math.max(queryHeight,bit(t));
   let expectN=0,actualN=0;
   for(let i=0;i<n;i++){let z0=meta[i],poly=z0.y.sub(l).mul(z0.y.sub(h)).div(q0.pow(2)),raw=dot(g,D[i]),gv=dot(unit,D[i]);A(raw.eq(poly.div(q(1).add(z0.y.pow(2)))),'exact covector implements desired vertical quadratic');res.rationalCovectorChecks++;
    A(gv.cmp(0)===poly.cmp(0)&&gv.cmp(0)!==0,'unit vector exact strict desired sign on every copy');
    if(gv.cmp(0)<0){A(gv.abs().cmp(q0.pow(2).mul(q(1,100000)))>=0&&gv.abs().cmp(q0.pow(2).mul(4))<=0,'negative normalized margin and amplitude scale with copy width squared');res.scaledNegativeMarginChecks++;}
    let expected=z0.j===j&&z0.x>=a&&z0.x<=b&&baseY[z0.x]>=lo&&baseY[z0.x]<=hi,{A:A0,B0}=scales[z0.x],pw=powSign(A0,B0,gv);
    A(pw!==0&&(pw<0)===expected,'exact actual same-radius ball strict isolated shell/copy witness');res.strictLowerPhysicalPowers++;if(expected)expectN++;if(pw<0)actualN++;
    if(i===0||i===n-1||i===Math.floor(n/2))A(d2(P[i],center).sub(R_a.pow(2)).cmp(0)===pw,'independent actual centre radius physical power sign');
   }
   A(expectN===actualN,'actual shared-shell copy trace count');res.copyIsolationChecks++;res.strictLowerPhysicalQueries++;res.sharedRadiusChecks++;thisQ++;
  }
 }
 A(radiusList.size===4,'all copies with same base left interval share four literal radii');res.actualHeightChecks++;res.lowerBanks.push({copies,N:n+1,base:nb,w,commonShells:nb,sharedRadii:radiusList.size,sBits:24,pointHeight,queryHeight,actualQueries:thisQ});
}
// Small high precision shell stocks: actual interior signs compared with complete hemisphere bank for diverse real balls.
for(let mode of [0,1]){
 let s0=dyad(100),D=[],P=[],meta=[];
 for(let j=1;j<=5;j++)for(let k=0;k<(mode===0?2:3);k++){let y=q((j-1)*3+k+1,17),d=smallCircle(y),rho=s0.pow(2*j);D.push(d);P.push(scale(d,rho));meta.push({j,rho});}
 let H=hemispheres(D),n=D.length,units=[...H.values()].slice(0,18).map(g=>rationalUnit(g,80)),tested=0,fix=0;
 for(let l=1;l<=5;l++)for(let u of units)for(let k of [0,1,2,4,8]){
  let R0=s0.pow(2*l-1),delta=k===0?q(0):R0.mul(s0.pow(k)),c=scale(u,R0.add(delta).neg()),B0=scale(c,q(-2)),D0=norm(c).sub(R0.pow(2)),hit=0;for(let i=0;i<n;i++){let pw=norm(P[i]).add(dot(B0,P[i])).add(D0);A(pw.eq(d2(P[i],c).sub(R0.pow(2))),'actual high precision interior shell physical power');res.physicalUpperPowerChecks++;A(pw.eq(meta[i].rho.mul(dot(B0,D[i])).add(meta[i].rho.pow(2)).add(D0)),'actual single-shell spherical affine cap identity');res.sphericalCapIdentityChecks++;if(pw.cmp(0)<0)hit|=1<<i}
  let occupied=[...new Set(meta.filter((a,i)=>hit&(1<<i)).map(a=>a.j))];if(occupied.length<2)continue;
  let a=occupied[0],b=occupied[occupied.length-1],mask=meta.reduce((m,z,i)=>z.j>a&&z.j<b?m|1<<i:m,0),interior=mask&hit;
  A([...H.keys()].some(x=>(x&mask)===interior),'true ball interior shell interval exact hemisphere trace after endpoint shells removed');res.allBallInteriorChecks++;tested++;
  let ell=1;while(ell<=5&&s0.pow(2*ell).cmp(R0.mul(4))>0)ell++;A(ell<=a,'actual multishell fixed-radius first scale bound');let M=meta.reduce((m,z,i)=>z.j>ell&&z.j<b?m|1<<i:m,0),sub0=hit&M;A([...H.keys()].some(x=>(x&M)===sub0),'true fixed-radius intermediate shells exact fixed-start hemisphere interval');res.fixedRadiusInteriorChecks++;fix++;
 }
 res.upperBanks.push({mode,n,hemisphereTraces:H.size,testedInterior:tested,fixedRadius:fix});
}
if(typeof console!=="undefined")console.log(JSON.stringify(res,null,2));else text(JSON.stringify(res,null,2));
