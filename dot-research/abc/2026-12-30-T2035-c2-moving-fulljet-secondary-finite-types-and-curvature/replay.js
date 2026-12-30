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
const result={banks:[],normalizedRootChecks:0,normalizedRankChecks:0,actualRankChecks:0,actualSphereChecks:0,compressedIdentityChecks:0,actualGramResidualChecks:0,actualResidualScaleLowerChecks:0,actualResidualScaleUpperChecks:0,actualQuadraticAnchorChecks:0,actualNonquadraticRatioChecks:0};
for(let K of kinds){
   let C=K.L.map(comp),Fun=z=>sub(out(T(z),T(z)),C.reduce((r,M,i)=>add(r,scale(M,z[i])),ZZ)),jac=z=>U.map((u,i)=>sub(add(out(T(z),u),out(u,T(z))),C[i]));
   let roots=K.name==="regular"?[v(0,0,0),v(1,0,0),v(0,1,0),v(0,0,1)]:[v(0,0,0)];
   for(let z of roots){A(norm(Fun(z)).eq(0),'exact normalized matrix equation root');result.normalizedRootChecks++;A(rank(jac(z))===(K.name==="regular"?3:K.name==="rankone-horn"?1:2),'exact normalized derivative rank');result.normalizedRankChecks++}
   if(K.name==="quartic"){A(rank([v(1,0),v(0,1)])===2,'exact independent second and third graph coefficient normal directions');result.normalizedRankChecks++}
}
for(let [l,P] of [[5,20],[10,40],[20,72],[40,160],[80,320],[160,704],[320,1400]]){
 let t0=dyad(l),s=dyad(P),S=s.b;
 for(let K of kinds){
   let W=[V0,...Ds.map((M,i)=>add(M,scale(K.L[i],s)))];
   A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'actual fullfirstjet moving graph rank4');result.actualRankChecks++;
   let JD=common([...K.L.flat()]),JJ=K.L.map(M=>raw(M,JD)),D0=raw(V0,1n),D=Ds.map(M=>raw(M,1n)),WI=W.map(M=>raw(M,common(M))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);A(detG>0n,'actual basis Gram determinant');
   let values=[];
   if(K.name==="regular"){for(let z of [v(0,0,0),v(1,0,0),v(0,1,0),v(0,0,1)])for(let e of [v(1,0,-1),v(-1,1,0)])values.push({z:add(z,scale(e,t0)),anchor:z,t:t0});}
   else for(let sg of [-1,1])for(let j of [-1,0,1])for(let k of [-1,1]){
     let t=t0.mul(sg),eps=t0.pow(K.m),q0=q(0),w0=q(0);
     if(K.name==="cubic"||K.name==="quartic")q0=t.pow(2);
     if(K.name==="quartic")w0=t.pow(3);
     if(K.name==="rankone-horn"){q0=t.pow(2).mul(q(k,2));w0=t.pow(2)}
     values.push({z:v(t,q0.add(eps.mul(q(j,16))),w0.add(eps.mul(q(k,32)))),anchor:v(0,0,0),t:t0})
   }
   for(let {z,anchor,t} of values){
     let u=scale(z,s),UD=common(u),ui=raw(u,UD),R0=ui.reduce((a,x)=>a+x*x,0n),E=4n*UD*UD+R0,H=4n*UD*UD,X=[E,...ui.map(x=>4n*UD*x),4n*UD*UD-R0],V=outI(X,X),F0=JD*S,
     M=V.map((v0,i)=>F0*(v0-H*H*D0[i]-D.reduce((a,row,k)=>a+H*X[k+1]*row[i],0n))-JJ.reduce((a,row,k)=>a+H*X[k+1]*row[i],0n));
     A(X.slice(1).reduce((a,x)=>a+x*x,0n)===E*E,'literal actual rational S3');result.actualSphereChecks++;
     let Yv=T(z),C=K.L.map(comp),F=sub(out(Yv,Yv),C.reduce((r,M,i)=>add(r,scale(M,z[i])),ZZ)),Dden=F0*E*E;
     for(let i=1;i<=3;i++)for(let j=i;j<=3;j++){
       let y=F[i*5+j].mul(s.pow(2));A(M[i*5+j]*E*E*y.b===Dden*H*H*y.a,'actual normalized tangent residual entry');result.compressedIdentityChecks++;
     }
     let vv=WI.map(M=>dotI(M,V)),aug=G.map((r,j)=>[...r,vv[j]]);aug.push([...vv,dotI(V,V)]);let num=det(aug),den=detG*E**4n;A(num>=0n,'actual full residual via augmented Gram');result.actualGramResidualChecks++;
     let bd=s.pow(2).mul(t.pow(K.m)).pow(2);
     A(1024n*num*bd.b>=bd.a*den,'actual residual lower at stated finite-type scale');result.actualResidualScaleLowerChecks++;
     A(num*bd.b<=4096n*bd.a*den,'actual full residual upper at stated scale');result.actualResidualScaleUpperChecks++;
     let A0=sx(scale(anchor,s)),x=v(...X.slice(1).map(y=>q(y,E))),d2q=d2(x,A0).pow(2);
     if(K.m<=2){A(d2q.a*den<=4096n*num*d2q.b,'actual squared physical distance to root witness controlled by residual');result.actualQuadraticAnchorChecks++}
     else{let rel=t.pow(2*(K.m-2)).mul(4096);A(d2q.a*den*rel.a>=num*d2q.b*rel.b,'actual squared-chord-vs-residual ratio genuinely diverges at higher jets');result.actualNonquadraticRatioChecks++}
   }
   result.banks.push({type:K.name,keyBits:l,scaleBits:P,sites:values.length})
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
