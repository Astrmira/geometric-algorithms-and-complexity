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

const R={banks:[],actualSpaces:0,actualSphere:0,actualGram:0,box:0,compressed:0,scales:0,geometricH:0,center:0};
for(let [l,P] of [[4,12],[12,40],[24,80],[48,144]]){
 let s=dyad(P),t0=dyad(l),eps=t0.pow(3),gamma=s.pow(2).mul(eps),sqrtE=dyad(3*l/2),rho=gamma.mul(32);
 let W=[V0,Ds[0],Ds[1],add(Ds[2],scale(J1,s))];A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'actual horn moving system');R.actualSpaces++;
 let WI=W.map(z=>raw(z,common(z))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 for(let j=0;j<=l/2;j++){
 let T=t0.mul(dyad(j)),D=v(s.mul(T).mul(4),s.mul(eps).div(T).mul(4),s.mul(T.pow(2)).mul(4),rho.mul(4));
 A(T.cmp(sqrtE)>=0,'far band genuine');R.scales++;
 A(D[0].mul(D[1]).mul(D[2]).mul(D[3]).div(gamma.pow(4)).eq(s.pow(3).mul(eps).mul(T.pow(2)).mul(rho).mul(256).div(gamma.pow(4))),'all-axis product scaling');R.geometricH++;
 for(let h of [-1,1])for(let k of [-1,0,1]){
 let t=T.mul(q(3*h,4)),y=eps.div(T).mul(q(k,8)),w=t.pow(2).add(eps.mul(q(k,16))),z=v(t,y,w),x=sx(scale(z,s)),X=v(1,...x),E=common(X),ui=raw(X,E),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((row,i)=>[...row,vv[i]]);aug.push([...vv,dotI(VV,VV)]);let delta2=q(det(aug),detG*E**4n);
 A(norm(x).eq(1),'true sphere');R.actualSphere++;A(delta2.cmp(0)>=0&&delta2.cmp(rho.pow(2))<=0,'true full Gram layer');R.actualGram++;
 let a0=x[3].add(1).div(2),r1=x[0].pow(2).sub(s.mul(a0).mul(x[2])),r2=x[0].mul(x[1]),r3=x[0].mul(x[2]),r4=x[1].pow(2),r5=x[1].mul(x[2]),r6=x[2].pow(2);
 let E0=s.pow(2).mul(a0.pow(2));A(vecEq(v(r1,r2,r3,r4,r5,r6),scale(v(t.pow(2).sub(w),t.mul(y),t.mul(w),y.pow(2),y.mul(w),w.pow(2)),E0)),'true annihilating row values');R.compressed+=6;
 let err=x[3].sub(1).add(s.mul(x[2]).div(2)),p=v(...x.slice(0,3),err);
 for(let u=0;u<4;u++){A(p[u].abs().cmp(D[u].div(2))<=0,'actual far box coordinate');R.box++}
 }
 }
 for(let k of [-1,0,1]){let x=sx(scale(v(sqrtE.mul(q(k,2)),sqrtE.div(3),eps.div(7)),s));A(norm(x).eq(1)&&d2(x,x0).cmp(rho)<=0,'central actual squared chord bound');R.center++}
 R.banks.push({l,P,farBands:l/2+1,farPoints:6*(l/2+1),centralPoints:3});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));