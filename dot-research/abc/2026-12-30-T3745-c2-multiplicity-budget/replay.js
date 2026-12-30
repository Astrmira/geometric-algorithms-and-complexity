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

const J13=add(out(U[0],U[2]),out(U[2],U[0])),J23=add(out(U[1],U[2]),out(U[2],U[1]));
const banks=[
 {name:"four-regular",L:[J1,J2,J3],roots:[[v(0,0,0),3,1],[v(1,0,0),3,1],[v(0,1,0),3,1],[v(0,0,1),3,1]],pairs:[[1,1,1],[2,2,2],[3,3,3]]},
 {name:"two-quadratic",L:[J1,ZZ,J13],roots:[[v(0,0,0),2,2],[v(1,0,0),2,2]],pairs:[[1,1,1],[1,3,3]],paths:[[v(0,0,0),v(0,1,0),2],[v(1,0,0),v(0,0,1),2]]},
 {name:"cubic-plus-regular",L:[ZZ,J1,J3],roots:[[v(0,0,0),2,3],[v(0,0,1),3,1]],pairs:[[1,1,2],[3,3,3]],curved:"cubic"},
 {name:"ordinary-rank1-plus-regular",L:[ZZ,ZZ,J3],roots:[[v(0,0,0),1,3],[v(0,0,1),3,1]],pairs:[[3,3,3]],rankOne:"ordinary"},
 {name:"quartic-unique",L:[ZZ,J1,Jx],roots:[[v(0,0,0),2,4]],pairs:[[1,1,2],[1,2,3]],curved:"quartic"},
 {name:"exceptional-rank1-rank2form",L:[ZZ,ZZ,add(J1,J2)],roots:[[v(0,0,0),1,4]],pairs:[[1,1,3],[2,2,3]],rankOne:"rank2form"},
 {name:"exceptional-rank1-rank1form",L:[ZZ,ZZ,J1],roots:[[v(0,0,0),1,4]],pairs:[[1,1,3]],rankOne:"rank1form"}
];
let R={banks:[],normalizedRoots:0,derivativeRanks:0,associativity:0,quadraticProducts:0,jetChecks:0,actualSpaces:0,actualSphere:0,actualGram:0};
const unit=i=>v(...range(4).map(j=>i===j?1:0)),zero=v(0,0,0,0);
for(let K of banks){
 let C=K.L.map(comp),Fun=z=>sub(out(T(z),T(z)),C.reduce((r,M,i)=>add(r,scale(M,z[i])),ZZ)),jac=z=>U.map((u,i)=>sub(add(out(T(z),u),out(u,T(z))),C[i]));
 let Lmul=(i,j)=>{if(i===0)return unit(j);if(j===0)return unit(i);let e=K.pairs.find(a=>(a[0]===i&&a[1]===j)||(a[0]===j&&a[1]===i));return e?unit(e[2]):zero};
 let mul=(a,b)=>range(4).reduce((v0,i)=>range(4).reduce((u,j)=>add(u,scale(Lmul(i,j),a[i].mul(b[j]))),v0),zero);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){A(vecEq(mul(Lmul(i,j),unit(k)),mul(unit(i),Lmul(j,k))),'exact associative quotient multiplication');R.associativity++}
 for(let i=1;i<=3;i++)for(let j=i;j<=3;j++){let a=Lmul(i,j),b=v(0,...C.map(M=>M[i*5+j]));A(vecEq(a,b),'exact product equals actual compressed Q relation');R.quadraticProducts++}
 let jets=[];
 for(let [z,r,m] of K.roots){A(norm(Fun(z)).eq(0),'true normalized root');R.normalizedRoots++;A(rank(jac(z))===r,'true derivative rank');R.derivativeRanks++;jets.push(v(1,...z))}
 if(K.paths){for(let [p,l,m] of K.paths){A(norm(Fun(p)).eq(0)&&norm(jac(p).reduce((u,A,i)=>add(u,scale(A,l[i])),ZZ)).eq(0)&&norm(out(T(l),T(l))).cmp(0)>0,'quadratic path exact leading');R.jetChecks++;jets.push(v(0,...l))}}
 if(K.curved){let c=K.curved==="cubic"?3:4;let coeff=range(7).map(_=>ZZ),zcoeff=[v(0,0,0),v(1,0,0),v(0,1,0),K.curved==="quartic"?v(0,0,1):v(0,0,0)];
 for(let i=1;i<4;i++){for(let j=1;j<4;j++)coeff[i+j]=add(coeff[i+j],out(T(zcoeff[i]),T(zcoeff[j])));coeff[i]=sub(coeff[i],C.reduce((r,M,k)=>add(r,scale(M,zcoeff[i][k])),ZZ))}
 A(coeff.slice(0,c).every(z=>norm(z).eq(0))&&norm(coeff[c]).cmp(0)>0,'exact leading cubic/quartic path');R.jetChecks++;
 for(let i=1;i<c;i++)jets.push(v(0,...zcoeff[i]));
 }
 if(K.rankOne){jets.push(v(0,1,0,0),v(0,0,1,0));A(K.roots[0][1]===1&&C[0].every(z=>z.eq(0))&&C[1].every(z=>z.eq(0)),'two-dimensional exact derivative kernel');R.jetChecks++;
 if(K.rankOne!=="ordinary"){let H=K.rankOne==="rank2form"?add(out(U[0],U[0]),out(U[1],U[1])):out(U[0],U[0]),contr=sub(H,C[2]);A(norm(contr).eq(0),'second contracted residual jet annihilator');R.jetChecks++;jets.push(v(0,0,0,1))}
 }
 A(jets.length===4&&rank(jets)===4,'four independent local jet functionals restricted to affine basis');R.jetChecks++;
 for(let s of [dyad(8),dyad(40),dyad(120)]){
 let W=[V0,...Ds.map((M,i)=>add(M,scale(K.L[i],s)))];A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'real rank-four moving jet');R.actualSpaces++;
 let WI=W.map(M=>raw(M,common(M))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 for(let [z] of K.roots){let x=sx(scale(z,s)),X=v(1,...x),E=common(X),ui=raw(X,E),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((row,i)=>[...row,vv[i]]);aug.push([...vv,dotI(VV,VV)]);let num=det(aug),den=detG*E**4n;A(norm(x).eq(1),'true sphere root control');R.actualSphere++;A(num>=0n&&q(num,den).cmp(s.pow(6).mul(64))<=0,'actual residual O(s^3) at normalized root');R.actualGram++}
 }
 R.banks.push({type:K.name,roots:K.roots.map(([z,r,m])=>({z:z.map(t=>t.str()),rank:r,multiplicity:m})),dimension:4});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));