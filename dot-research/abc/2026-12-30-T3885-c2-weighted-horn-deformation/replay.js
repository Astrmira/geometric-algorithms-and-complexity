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

const J1=lift(U[0]),J2=lift(U[1]),J3=lift(U[2]),Jx=add(out(U[0],U[1]),out(U[1],U[0])),ZZ=Array(25).fill(q(0));
const kinds=[{name:"regular",L:[J1,J2,J3],m:1},{name:"quadratic",L:[ZZ,J2,J3],m:2},{name:"cubic",L:[ZZ,J1,J3],m:3},{name:"quartic",L:[ZZ,J1,Jx],m:4},{name:"rankone-horn",L:[ZZ,ZZ,J1],m:3}];
function common(a){return a.reduce((D,z)=>D/fastgcd(D,z.b)*z.b,1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'common denominator');return z.a*(D/z.b)})}
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[k],a[i]]=[a[i],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss');a[i][j]=z/d}a[i][k]=0n}d=p}return s*a[n-1][n-1]}
const outI=(a,b)=>a.flatMap(x=>b.map(y=>x*y)),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),T=v3=>v(0,...v3,0);

const pairs=[[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]],u4=i=>v(...range(4).map(j=>j===i?1:0)),z4=v(0,0,0,0);
const idx=(i,j)=>pairs.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),at=(m,i,j)=>i===0?u4(j):j===0?u4(i):m.slice(4*idx(i,j),4*idx(i,j)+4),mul=(m,a,b)=>range(4).reduce((z,i)=>range(4).reduce((y,j)=>add(y,scale(at(m,i,j),a[i].mul(b[j]))),z),z4);
function table(q2,q3,r1,r2,r3){let P=v(q3.mul(r2),0,0,0),Q=v(q3.mul(r1).neg(),q3.mul(r3).neg(),q2,q3),R=v(r2.mul(q2).neg(),r1,r2,r3),S=mul([u4(3),P,R,Q,z4,z4].flat(),u4(1),P),Z2=mul([u4(3),P,R,Q,S,z4].flat(),u4(1),R);return [u4(3),P,R,Q,S,Z2].flat()}
function liftTable(m,k){let M=Array(25).fill(q(0)),trace=q(0);for(let [i,j] of pairs){let c=at(m,i,j)[k];M[i*5+j]=M[j*5+i]=c;if(i===j)trace=trace.add(c)}return sub(M,scale(DV(N),trace.div(2)))}
function residual(x,W){let WI=W.map(z=>raw(z,common(z))),G=WI.map(u=>WI.map(v=>dotI(u,v))),detG=det(G),X=v(1,...x),E=common(X),ui=raw(X,E),V=outI(ui,ui),vv=WI.map(u=>dotI(u,V)),aug=G.map((r,i)=>[...r,vv[i]]);aug.push([...vv,dotI(V,V)]);return q(det(aug),detG*E**4n)}
let R={banks:[],canonicalAssoc:0,weightedIdentities:0,rootDerivativeRank:0,actualSpaces:0,actualSphere:0,actualGram:0,actualGraph:0,dyadicBounds:0};
const types=[
 {name:"rank2-H",par:v(0,1,0,0,0),roots:[[v(0,0),0]]},
 {name:"ordinary-plus-regular",par:v(0,0,0,0,1),roots:[[v(0,0),0],[v(1,0),2]]},
 {name:"cubic-split",par:v(1,0,0,0,0),roots:[[v(0,0),1],[v(0,1),2]]},
 {name:"mixed-regular",par:v(0,1,0,1,0),roots:[[v(1,1),2],[v(-1,-1),2]]},
 {name:"mixed-quartic",par:v(-4,-1,-6,1,4),roots:[[v(1,-1),1]]}
];
function f(par,t,u){let [q2,q3,r1,r2,r3]=par;return v(t.mul(u).sub(q3.mul(r2)),u.pow(2).sub(q2.mul(u)).sub(q3.mul(t.pow(2).sub(r3.mul(t)).sub(r1))),t.pow(3).sub(r2.mul(u)).sub(r3.mul(t.pow(2))).sub(r1.mul(t)).add(r2.mul(q2)))}
function jac(par,t,u){let [q2,q3,r1,r2,r3]=par;return [v(u,t),v(q3.mul(r3.sub(t.mul(2))),u.mul(2).sub(q2)),v(t.pow(2).mul(3).sub(r3.mul(t).mul(2)).sub(r1),r2.neg())]}
for(let K of types){
 let m=table(...K.par);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){A(vecEq(mul(m,at(m,i,j),u4(k)),mul(m,u4(i),at(m,j,k))),'exact canonical assoc');R.canonicalAssoc++}
 for(let [z,r] of K.roots){A(f(K.par,...z).every(t=>t.eq(0))&&rank(jac(K.par,...z))===r,'weighted-limit exact root and tangent derivative rank');R.rootDerivativeRank++}
 for(let [aBits,sBits] of [[4,24],[12,64],[24,144]]){
 let a=dyad(aBits),s=dyad(sBits),par=K.par.map((v,i)=>v.mul(a.pow([3,2,4,3,2][i]))),m0=table(...par),W=[add(V0,scale(liftTable(m0,0),s.pow(2))),...Ds.map((D,i)=>add(D,scale(liftTable(m0,i+1),s)))];
 A(rank(W)===4&&W.every(x=>sr(x).eq(0))&&W.every((x,i)=>[0,1,2,3].every(j=>x[j].eq(i===j?1:0))),'true W graph lift with trace');R.actualSpaces++;
 for(let [z,r] of K.roots){
 let t=z[0].mul(a.pow(2)),u=z[1].mul(a.pow(3)),Z=t.pow(2),x=sx(scale(v(t,u,Z),s)),delta2=residual(x,W),rho=s.pow(3).mul(a.pow(6)).mul(256);
 A(f(par,t,u).every(x=>x.eq(0)),'exact weighted root identity');R.weightedIdentities++;
 A(norm(x).eq(1)&&delta2.cmp(0)>=0&&delta2.cmp(rho.pow(2))<=0,'actual true sphere at weighted root, residual <=Cs³a⁶');R.actualSphere++;R.actualGram++;
 let v0=scale(x.slice(0,3),q(1).div(s)),chi=v(1,...v0);
 for(let [i,j] of pairs){let er=s.pow(2).mul(v0[i-1].mul(v0[j-1]).sub(dot(chi,at(m0,i,j))));A(er.pow(2).cmp(delta2.mul(64))<=0,'actual graph residual from true Gram');R.actualGraph++}
 }
 let eps=a.pow(6);
 if(par[1].mul(par[3]).abs().cmp(eps)>0)eps=a.pow(5);
 // prepare honest near-horn sites with |TU|<=eps and all natural parameter bounds
 let t=a.pow(2).div(2),vv=[q(0),a.pow(4).div(3),a.pow(4).div(-4)];
 for(let u of vv){
 let Z=t.pow(2).add(eps.div(16)),x=sx(scale(v(t,u,Z),s)),delta2=residual(x,W),rho=s.pow(2).mul(eps).mul(256);A(norm(x).eq(1)&&delta2.cmp(0)>=0&&delta2.cmp(rho.pow(2))<=0,'actual near-deformation layer residual');R.actualSphere++;R.actualGram++;
 A(t.pow(3).abs().cmp(eps)<=0&&u.pow(2).cmp(eps)<=0&&t.mul(u).abs().cmp(eps)<=0&&Z.sub(t.pow(2)).abs().cmp(eps)<=0,'honest horn dyadic inequalities');R.dyadicBounds+=4;
 }
 R.banks.push({type:K.name,aBits,sBits,roots:K.roots.length,nearPoints:vv.length});
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));