"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const min=(a,b)=>a.cmp(b)<=0?a:b;
function pow2(j){return j>=0?q(1n<<BigInt(j)):q(1,1n<<BigInt(-j))}
function floorQ(x){let z=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)z--;return z}
function floorSqrtQ(x){assert(x.cmp(0)>=0);let lo=0n,hi=1n;while(q(hi*hi).cmp(x)<=0)hi*=2n;while(hi-lo>1n){let m=(hi+lo)>>1n;if(q(m*m).cmp(x)<=0)lo=m;else hi=m}return lo}
let result={actualBallQueries:0,actualStockPowerChecks:0,unchargedGoodQueries:0,distinctUniformGoodTraces:0,improvedNearNestChecks:0,relativeBandChecks:0,parameterCodeCounts:[],proxyShellChecks:0,sphericalLabels:0,separatedSphereTriples:0,exactSphereAreaIdentity:0,perturbedShellAreaChecks:0,finiteProjectionDirections:0,projectedAreaChecks:0,beltMeasureChecks:0,stripMaxima:[],gridColorChecks:0};
let Rho=q(1),r=q(1,4096),alpha=q(1,4),xi=r.div(alpha),el=alpha.mul(r),L0=q(1n<<80n);
let P=[v(0,0,0)];for(let x of [-1,1])for(let y of [-1,1])P.push(v(el.mul(x),el.mul(y),0));P.push(v(1,0,0),v(-1,0,0),v(0,1,0),v(0,-1,0));
let az=r.div(64),g0=r.pow(2).div(256),z=q(2).sub(az.div(2)).div(L0);for(let [x,y] of [[2,0],[-2,0],[0,2],[0,-2]])P.push(v(x,y,z));for(let zz of [2,4,6,-2,-4,-6])P.push(v(0,0,zz));let M=8;
let bank=range(P.length).filter(i=>i!==0).sort((i,j)=>norm(P[i]).cmp(norm(P[j]))||i-j).slice(0,M);assert(bank.every((x,i)=>x===i+1)&&norm(P[bank[M-1]]).eq(1));
function query(c,g){let R2=norm(c).add(g),H=P.map(p=>d2(p,c).cmp(R2)<0);assert(H[0]&&bank.every(j=>!H[j]));result.actualBallQueries++;result.actualStockPowerChecks+=P.length;result.unchargedGoodQueries++;return {c,R2,H,g,L2:norm(c)}}
function J(q0){let j=q0.R2.a.toString(2).length-q0.R2.b.toString(2).length;j=Math.floor(j/2);while(pow2(2*j).cmp(q0.R2)>0)j--;while(pow2(2*j+2).cmp(q0.R2)<=0)j++;let step=xi.mul(pow2(j)),cells=q0.c.map(z=>floorQ(z.div(step))),rCell=floorSqrtQ(q0.R2.div(step.pow(2))),cc=cells.map(z=>step.mul(z)),Rj=step.mul(rCell);let proxy=sub(P[0],cc);assert(d2(q0.c,cc).cmp(step.pow(2).mul(3))<=0&&Rj.pow(2).cmp(q0.R2)<=0&&Rj.add(step).pow(2).cmp(q0.R2)>0);let y2=norm(proxy).div(Rj.pow(2));assert(y2.cmp(q(1).sub(xi.mul(6)).pow(2))>=0&&y2.cmp(q(1).add(xi.mul(6)).pow(2))<=0);result.proxyShellChecks++;return [j,...cells,rCell].join(':')}
let U=[];for(let i=0;i<4;i++){let a=az.mul(i===0?1:i===1?-1:0),b=az.mul(i===2?1:i===3?-1:0),L=L0.mul(q(1).add(az.mul(i-2).div(128)));U.push(query(v(a,b,L),g0))}
let Mset=new Set(U.map(q0=>q0.H.map(Number).join(''))),sizes=U.map(q0=>q0.H.filter(Boolean).length);assert(Mset.size===4&&sizes.every(k=>k===sizes[0]),'distinct uniform local traces');result.distinctUniformGoodTraces+=Mset.size;
for(let A0 of U)for(let B0 of U){assert(A0.L2.cmp(B0.L2.mul(q(1).sub(xi.mul(5)).pow(2)))>0&&B0.L2.cmp(A0.L2.mul(q(1).sub(xi.mul(5)).pow(2)))>0,'relative radius band');assert(d2(A0.c,B0.c).cmp(B0.R2.mul(xi.pow(2)).mul(64))<=0,'parameter center cluster');result.relativeBandChecks++}
let codes=new Set(U.map(J));assert(codes.size<=8);result.parameterCodeCounts.push({label:'origin, giant reference 2^80',distinctUniformTraces:Mset.size,codes:codes.size,xi:xi.str()});
let extra=[];for(let a of [-1,0,1])for(let ratio of [q(1),q(1).add(xi.mul(6)),q(1).add(xi.mul(12)),q(2),q(1n<<40n)])extra.push(query(v(az.mul(a),0,L0.mul(ratio)),g0));for(let A0 of extra)for(let B0 of extra)if(A0.L2.cmp(B0.L2.mul(q(1).sub(xi.mul(5)).pow(2)))<=0){assert(A0.H.every((x,i)=>!x||B0.H[i]),'improved relative nesting literal');result.improvedNearNestChecks++}
// Rational great-circle controls with radial perturbations.
const V=t=>v(q(1).sub(t.pow(2)).div(q(1).add(t.pow(2))),t.mul(2).div(q(1).add(t.pow(2))),0);
let sphere=[],seen=new Set();for(let i=-8;i<=8;i++)for(let sg of [-1,1]){let z=scale(V(q(i,8)),sg),k=z.map(x=>x.str()).join(',');if(!seen.has(k)){seen.add(k);sphere.push(z)}}let eps=dyad(80),S=sphere.map((p,i)=>scale(p,q(1).add(eps.mul(i%2?1:-1))));result.sphericalLabels=sphere.length;
let omega=q(1,4),smallArea=omega.pow(3).div(4096),mu=q(1,8),h0=q(1,1024);
function frame(u,v0){let D=q(1).add(u.pow(2)).add(v0.pow(2)),e1=v(q(1).sub(u.pow(2).mul(2).div(D)),u.mul(v0).mul(-2).div(D),u.mul(-2).div(D)),e2=v(u.mul(v0).mul(-2).div(D),q(1).sub(v0.pow(2).mul(2).div(D)),v0.mul(-2).div(D)),n=v(u.mul(2).div(D),v0.mul(2).div(D),q(1).sub(u.pow(2)).sub(v0.pow(2)).div(D));assert(norm(e1).eq(1)&&norm(e2).eq(1)&&norm(n).eq(1)&&dot(e1,e2).eq(0)&&dot(e1,n).eq(0)&&dot(e2,n).eq(0));return {e1,e2,n}}
let frames=[];for(let x of [-2,-1,0,1,2])for(let y of [-2,-1,0,1,2])frames.push(frame(q(x,2),q(y,2)));result.finiteProjectionDirections=frames.length;
let small=frames.map(()=>0),tri=0;for(let i=0;i<sphere.length;i++)for(let j=i+1;j<sphere.length;j++)for(let k=j+1;k<sphere.length;k++){let a=d2(sphere[i],sphere[j]),b=d2(sphere[i],sphere[k]),c=d2(sphere[j],sphere[k]);if(min(min(a,b),c).cmp(omega.pow(2))<0)continue;let cr=cross(sub(sphere[j],sphere[i]),sub(sphere[k],sphere[i])),cp=cross(sub(S[j],S[i]),sub(S[k],S[i]));assert(norm(cr).mul(4).eq(a.mul(b).mul(c)),'exact sphere circle triangle area identity'); // cross²=abc/4
 assert(norm(cp).cmp(omega.pow(6).div(4096))>0,'actual perturbed shell area');result.separatedSphereTriples++;result.exactSphereAreaIdentity++;result.perturbedShellAreaChecks++;tri++;
 let belt=0;for(let z=0;z<frames.length;z++){let d=dot(cp,frames[z].n),d2p=d.pow(2);if(d2p.cmp(norm(cp).mul(mu.pow(2)))<=0)belt++;if(d2p.cmp(smallArea.pow(2).mul(4))<=0)small[z]++;result.projectedAreaChecks++}assert(belt<frames.length,'finite rational projections avoid some triangle belt');result.beltMeasureChecks++;
}
function stripMax(P,w){let best=1;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let d=sub(P[j],P[i]),D=norm(d);if(D.eq(0))continue;let n=v(d[1].neg(),d[0]),a=P.map(p=>dot(n,p)).sort((a,b)=>a.cmp(b));let z=0;for(let l=0;l<a.length;l++){if(z<l)z=l;while(z<a.length&&a[z].sub(a[l]).pow(2).cmp(w.pow(2).mul(4).mul(D))<=0)z++;best=Math.max(best,z-l)}}return best}
let Fgood=frames[12],Fbad=frames[14];assert(Fgood.n[2].eq(1)&&Fbad.n[2].eq(0));for(let [name,f] of [['normal circle projection',Fgood],['edge-on projection',Fbad]]){let X=S.map(p=>v(dot(p,f.e1),dot(p,f.e2))),mx=stripMax(X,h0);result.stripMaxima.push({name,N:S.length,maxStrip:mx,smallTriangleCount:small[frames.indexOf(f)],triples:tri});if(name==='normal circle projection'){assert(mx< S.length/4);let grid=h0.div(100);for(let p of X){let center=p.map(z=>grid.mul(floorQ(z.div(grid))));assert(d2(p,center).cmp(h0.div(50).pow(2))<0);result.gridColorChecks++}}else assert(mx===S.length)}
assert(result.improvedNearNestChecks>0&&result.distinctUniformGoodTraces===4&&result.exactSphereAreaIdentity>0);console.log(JSON.stringify(result,null,2));
