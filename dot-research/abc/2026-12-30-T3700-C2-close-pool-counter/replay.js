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

const R={banks:[],rank:0,sphere:0,gram:0,residualUpper:0,compressed:0,margins:0,tail:0,midpoint:0,radialGap:0,balls:0,ballPowers:0,parity:0,tube:0};
for(let [L,M] of [[8,4],[10,16],[14,64],[20,256],[26,1024],[40,4096],[60,16384]]){
 let s=dyad(6*L),a=s.pow(2),w=dyad(8*L),sig=dyad(3*L),rho=s.pow(2).mul(a.pow(2)).mul(8),gam=rho.div(512),Tmax=w.mul(M);
 A(w.pow(3).eq(a.pow(2))&&sig.pow(2).eq(s),'rational scales');
 let W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(Jx,s))];
 A(rank(W)===4&&W.every(z=>sr(z).eq(0)),'actual rank-four subspace');R.rank++;
 let WI=W.map(z=>raw(z,common(z))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 A(detG>0n,'true Gram invertible');
 let Z=[v(a,0,a.pow(3)),v(a.neg(),0,a.pow(3).neg()),v(a.div(2),0,a.div(2).pow(3)),v(a.div(-2),0,a.div(-2).pow(3)),v(Tmax,Tmax.pow(2),Tmax.pow(3))];
 let X=Z.map(z=>sx(scale(z,s))),R2=[];
 for(let j=0;j<X.length;j++){
 let x=X[j],z=Z[j],u=v(1,...x),E=common(u),ui=raw(u,E),V=outI(ui,ui),vv=WI.map(M=>dotI(M,V)),aug=G.map((r,i)=>[...r,vv[i]]);aug.push([...vv,dotI(V,V)]);let num=det(aug),den=detG*E**4n,delta2=q(num,den);
 A(norm(x).eq(1),'true sphere');R.sphere++; A(delta2.cmp(0)>=0,'nonnegative Gram');R.gram++;
 A(delta2.cmp(rho.pow(2))<=0,'actual delta<=rho');R.residualUpper++;R2.push(delta2.div(rho.pow(2)));
 let h=x[3].add(1).div(2),c11=x[0].pow(2).sub(s.mul(h).mul(x[1])),c12=x[0].mul(x[1]).sub(s.mul(h).mul(x[2]));
 A(c11.eq(s.pow(2).mul(h.pow(2)).mul(z[0].pow(2).sub(z[1])))&&c12.eq(s.pow(2).mul(h.pow(2)).mul(z[0].mul(z[1]).sub(z[2]))),'exact two projected rows');R.compressed+=2;
 }
 for(let j of [0,2]){A(add(X[j].slice(0,3),X[j+1].slice(0,3)).every(y=>y.eq(0))&&X[j][3].eq(X[j+1][3]),'opposite physical tangent exact midpoint');R.midpoint++;A(X[j][0].eq(X[j+1][0].neg())&&X[j][1].eq(0)&&X[j+1][1].eq(0)&&X[j][2].eq(X[j+1][2].neg()),'odd-even graph key checks');R.parity++;A(X[j][0].abs().mul(2).cmp(s.mul(w))<0&&X[j][2].abs().mul(2).cmp(s.mul(a.pow(2)))<0,'true fine tube key scales');R.tube++;}
 A(X[2][3].sub(X[0][3]).cmp(gam.mul(8))>0,'radial midpoint gap exceeds 8gamma');R.radialGap++;
 let min=null,maskRows=[];
 for(let sign of [1,-1]){
 let n=v(0,sig.div(-4),q(1,4),q(sign,2)),k=n[3].mul(X[0][3].add(X[2][3])).div(2),hit=[];
 A(norm(n).cmp(1)<=0,'normal <=1 suffices for unit margin by renormalization');
 let r=q(sign),c=r.mul(n[3]).add(k),center=scale(n.slice(0,3),q(1).div(c)),rad=norm(center).add(r.mul(n[3]).sub(k).div(c));A(c.cmp(0)>0&&rad.cmp(0)>0,'true finite ball each appropriate chart');R.balls++;
 for(let j=0;j<X.length;j++){
 let x=X[j],f=dot(n,x).sub(k);A(f.abs().cmp(gam)>=0,'actual margin');R.margins++;if(min===null||f.abs().cmp(min)<0)min=f.abs();if(f.cmp(0)>0)hit.push(j);
 let u=scale(x.slice(0,3),q(1).div(q(1).add(r.mul(x[3]))));A(c.mul(rad.sub(d2(u,center))).eq(f.mul(q(1).add(norm(u)))),'exact stereographic finite-ball power');R.ballPowers++;
 }
 let want=sign===1?[2,3]:[0,1];A(JSON.stringify(hit)===JSON.stringify(want),'real pair trace, far max misses both');maskRows.push(hit);
 }
 let tailGap=X[4][0].sub(X[0][0]).div(s.mul(w));A(tailGap.cmp(q(M-1))>0,'physical max outside prescribed close window');R.tail++;
 let fracApprox=z=>Number(z.a*1000000n/z.b)/1000000;
 R.banks.push({L,M,pointwiseResidualRatioSquaredApprox:R2.map(fracApprox),minMarginOverGammaApprox:fracApprox(min.div(gam)),tailGapOverWApprox:fracApprox(tailGap),maskRows});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));