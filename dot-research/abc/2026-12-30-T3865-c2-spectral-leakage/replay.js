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

let R={banks:[],actualSpaces:0,actualSphere:0,actualGram:0,spacing:0,leakageIdentities:0,commutatorIdentities:0,partition:0};
const mm=(a,b)=>a.map(r=>range(b[0].length).map(j=>r.reduce((s,x,i)=>s+x*b[i][j],0n))),mt=a=>range(a[0].length).map(j=>a.map(r=>r[j])),ms=(a,b)=>a.map((r,i)=>r.map((x,j)=>x-b[i][j])),sm=(a,c)=>a.map(r=>r.map(x=>x*c)),trI=a=>a.reduce((s,r,i)=>s+r[i],0n),isZ=a=>a.flat().every(x=>x===0n);
function adj(a){let n=a.length;return range(n).map(i=>range(n).map(j=>((i+j)%2?-1n:1n)*det(a.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))))}
function leakage(stock,E){
 let K=common([...stock.flat(),...E.flat()]),X=stock.map(r=>raw(r,K)),U=E.map(r=>raw(r,K)),A0=mm(mt(U),U),dA=det(A0),adjA=adj(A0),k=U[0].length,Id=range(k).map(i=>range(k).map(j=>i===j?1n:0n));
 A(dA>0n&&isZ(ms(mm(A0,adjA),sm(Id,dA))),'exact adjugate Gram');
 let Cs=[],Rs=[],num=0n;
 for(let i=0;i<stock[0].length;i++){
 let F=U.map((r,j)=>r.map(x=>x*X[j][i])),B0=mm(mt(U),F),C0=mm(adjA,B0),Rnum=ms(sm(F,dA),mm(U,C0)),Lnum=trI(mm(adjA,mm(mt(Rnum),Rnum)));
 A(Lnum>=0n&&isZ(mm(mt(U),Rnum)),'exact empirical projection leakage');R.leakageIdentities++;
 A(isZ(ms(mm(A0,C0),mm(mt(C0),A0))),'G-selfadjoint compressed multiplication');R.leakageIdentities++;
 Cs.push(C0);Rs.push(Rnum);num+=Lnum;
 }
 for(let i=0;i<Cs.length;i++)for(let j=i+1;j<Cs.length;j++){
 let lhs=sm(ms(mm(Cs[i],Cs[j]),mm(Cs[j],Cs[i])),dA),rhs=mm(adjA,ms(mm(mt(Rs[j]),Rs[i]),mm(mt(Rs[i]),Rs[j])));
 A(isZ(ms(lhs,rhs)),'exact leakage commutator identity');R.commutatorIdentities++;
 }
 return q(num,K*K*dA*dA*dA);
}
function checkW(W,stock,bound){
 let WI=W.map(z=>raw(z,common(z))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 A(rank(W)===4&&W.every(z=>sr(z).eq(0)),'actual W');R.actualSpaces++;
 for(let x of stock){let X=v(1,...x),E=common(X),ui=raw(X,E),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((row,k)=>[...row,vv[k]]);aug.push([...vv,dotI(VV,VV)]);let delta2=q(det(aug),detG*E**4n);
 A(norm(x).eq(1),'actual sphere');R.actualSphere++;A(delta2.cmp(0)>=0&&delta2.cmp(bound.pow(2))<=0,'actual residual upper bound');R.actualGram++;}
}
const approx=x=>Number(x.a*1000000000n/x.b)/1e9;
for(let [l,P] of [[4,12],[8,24],[12,40],[16,60]]){
 let T0=dyad(l),s=dyad(P),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(Jx,s))],N=12,stock=[];
 for(let i=0;i<N;i++){
 let t=T0.mul(q(i+1,N)),x=sx(scale(v(t,t.pow(2),t.pow(3)),s));
 if(i>0){A(x[0].sub(stock[i-1][0]).cmp(s.mul(T0).div(2*N))>=0,'exact projected spacing');R.spacing++}stock.push(x);
 }
 checkW(W,stock,s.pow(2).mul(T0.pow(4)).mul(64));
 let basis=stock.map(x=>v(1,...x.slice(0,3))),L0=leakage(stock,basis);
 A(L0.cmp(s.pow(2).mul(T0.pow(2)).div(1000000))>0,'actual affine spectral leakage remains >c squared long spread');
 R.banks.push({type:"quartic-leakage",l,P,N,leakageOverLongSpreadApprox:approx(L0.div(s.pow(2).mul(T0.pow(2))))});
}
for(let [l,P] of [[4,12],[12,40],[20,72]]){
 let s=dyad(P),noise=dyad(l),W=[V0,...Ds.map((D,j)=>add(D,scale([J1,J2,J3][j],s)))],stock=[],N=12,err=q(0);
 for(let anchor of [v(0,0,0),v(1,0,0),v(0,1,0),v(0,0,1)])for(let z0 of [v(0,0,0),v(1,0,-1),v(-1,1,0)]){
 let z=add(anchor,scale(z0,noise)),x=sx(scale(z,s)),x0a=sx(scale(anchor,s));stock.push(x);err=err.add(d2(x,x0a));
 }
 let rho=s.pow(2).mul(noise).mul(64);checkW(W,stock,rho);
 let basis=stock.map(x=>v(1,...scale(x.slice(0,3),q(1).div(s)))),L0=leakage(stock,basis);
 A(L0.cmp(rho.mul(100))<=0&&err.div(N).cmp(rho)<=0,'well-conditioned stock actual mean clustering and leakage controlled');
 R.banks.push({type:"regular-leakage",l,P,N,leakageOverRhoApprox:approx(L0.div(rho))});
}
for(let B of [2,8,20]){
 let e=dyad(B),stock=range(16).map(i=>v(q(i>>2,4).add(e.mul(q((i%4)-2,4))),q((i>>2)%2,3).add(e.mul(q(((i+1)%4)-2,4))))),basis=range(16).map(i=>range(4).map(j=>q((i>>2)===j?2:0))),L0=leakage(stock,basis),means=range(4).map(j=>scale(stock.slice(j*4,j*4+4).reduce((s,v)=>add(s,v),v(0,0)),q(1,4)));
 let cost=stock.reduce((s,x,i)=>s.add(d2(x,means[i>>2])),q(0)).div(16);A(cost.mul(4).eq(L0),'exact equal-mass partition mean variance vs HS leakage');R.partition++;
 R.banks.push({type:"partition",B,cost:cost.str(),leakage:L0.str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));