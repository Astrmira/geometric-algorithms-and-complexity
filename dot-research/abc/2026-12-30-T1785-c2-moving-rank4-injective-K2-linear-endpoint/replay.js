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

const J1=lift(U[0]),J3=lift(U[2]),W0=[V0,Ds[0],Ds[1],J3];
const TT=[out(U[0],U[0]),add(out(U[0],U[1]),out(U[1],U[0])),out(U[1],U[1])];
A(rank(W0)===4&&W0.every(M=>sr(M).eq(0))&&rank([...W0,...Ds])===5,'actual rank-four W0 with exact two-dimensional tangent kernel');
A(W0.slice(0,3).every(M=>norm(comp(M)).eq(0))&&vecEq(comp(J3),out(U[2],U[2])),'actual compression line outside two tangent directions');
A(rank([comp(J3),...TT])===4,'full symmetric-square injection modulo compressed line');
const result={banks:[],rankChecks:3,actualMovingChecks:0,actualSphereChecks:0,firstjetMatchChecks:0,compressedJetChecks:0,actualResidualScaleLowerChecks:0,actualResidualScaleUpperChecks:0,actualAffineErrorChecks:0,offGraphControls:0,uncorrectedRadialFailureChecks:0,actualScoreIdentityChecks:0,scoreErrorBoundChecks:0,strictSignTransferChecks:0};
function common(a){return a.reduce((m,x)=>x.b>m?x.b:m,1n)}
function rawScale(a,D){return a.map(x=>{A(D%x.b===0n,'dyadic integer denominator');return x.a*(D/x.b)})}
function outI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
let JD=common(J1),JJ1=rawScale(J1,JD),V0i=rawScale(V0,1n),D1=rawScale(Ds[0],1n),D2=rawScale(Ds[1],1n);
for(let [L,l] of [[4,8],[8,12],[16,20],[40,44],[80,70],[160,120],[400,220],[704,320],[1216,400]]){
 const S=1n<<B(L),T=1n<<B(l),s=dyad(L),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),J3];
 A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&rank([...W,...Ds])===6,'actual moving rank4 with one-dimensional exact tangent kernel');result.actualMovingChecks++;
 let bank={scaleBits:L,keyBits:l,physicalSites:0,signTransfers:0};
 for(let a of [-5,-3,-1,1,3,5])for(let beta of [-3,-1,0,2]){
   let t=q(a,T),z=t.pow(2).add(t.pow(3).mul(q(beta,8))),u=[s.mul(t),s.mul(z),q(0)],U=common(u),ui=rawScale(u,U),K0=ui.reduce((a,x)=>a+x*x,0n),E=4n*U*U+K0,H=4n*U*U,X=[E,...ui.map(k=>4n*U*k),4n*U*U-K0];
   A(X.slice(1).reduce((a,x)=>a+x*x,0n)===E*E,'actual rational sphere exactly');result.actualSphereChecks++;
   A(X[1]*u[0].b===H*u[0].a&&X[2]*u[1].b===H*u[1].a&&E+X[4]===2n*H,'exact graph firstjet coefficients');result.firstjetMatchChecks++;
   let V=outI(X,X),F=JD*S,M=V.map((v,i)=>F*(v-H*H*V0i[i]-H*X[1]*D1[i]-H*X[2]*D2[i])-H*X[2]*JJ1[i]);
   let V11=M[6],V12=M[7],V22=M[12],D=F*E*E;
   let c1=t.pow(2).sub(z),c2=t.mul(z),c3=z.pow(2),nu=s.pow(2),h2=q(H*H,E*E);
   for(let [N,c]of [[V11,c1],[V12,c2],[V22,c3]]){const k=c.mul(nu);A(N*E*E*k.b===D*H*H*k.a,'exact tangent block compressed projection (scaled quadratic model)');result.compressedJetChecks++}
   let bound=nu.mul(t.abs().pow(3)),bb=bound.a,bd=bound.b,err=M.reduce((a,x)=>a+abs(x),0n);
   A(abs(V12)*bd*4n>=D*bb,'actual residual lower by mixed tangent coordinate, contraction norm one');result.actualResidualScaleLowerChecks++;
   A(err*bd<=64n*D*bb,'full residual upper using explicit moving W linear combination');result.actualResidualScaleUpperChecks++;
   const LL=[u[0],u[1],q(0),q(1).sub(nu.mul(z).div(2))],Q=common(LL),Y=rawScale(LL,Q),Z=X.slice(1).map((x,i)=>x*Q-Y[i]*E),DZ=E*Q;
   A(Z.reduce((a,z)=>a+abs(z),0n)*bd<=8n*DZ*bb,'two actual keys affine approximation within order physical residual');result.actualAffineErrorChecks++;
   if(beta!==0){A(t.pow(2).cmp(z)!==0,'strict off-graph actual coordinate');result.offGraphControls++}
   A(abs(X[4]-E)*bd >=16n*E*bb,'uncorrected radial deviation genuinely much bigger than cubic residual scale');result.uncorrectedRadialFailureChecks++;
   for(let normal of [[7,0,0,1],[0,7,1,-1],[1,2,0,6],[0,1,1,0],[3,-2,4,1],[0,0,0,8]]){
     let n=normal.map(B);A(n.reduce((a,z)=>a+z*z,0n)<=64n,'true physical spatial normal scaled by 1/8 is norm <=1');
     let Pnum=X.slice(1).reduce((a,x,i)=>a+x*n[i],0n),Lnum=Y.reduce((a,x,i)=>a+x*n[i],0n),Enum=Z.reduce((a,x,i)=>a+x*n[i],0n);
     A(Pnum*Q-Lnum*E===Enum,'literal physical affine-score identity');result.actualScoreIdentityChecks++;
     A(abs(Enum)*bd<=64n*DZ*bb,'uniform score error for unrestricted spatial directions');result.scoreErrorBoundChecks++;
     for(let sgn of [-1n,1n]){
       let k=q(Lnum,8n*Q).add(bound.mul(16n*sgn)),PN=Pnum*k.b-8n*E*k.a,LN=Lnum*k.b-8n*Q*k.a;
       A(PN*LN>0n&&abs(PN)*bd>=8n*E*k.b*bb,'literal separated physical sign vs actual key affine score');result.strictSignTransferChecks++;bank.signTransfers++;
     }
   }
   bank.physicalSites++;
 }
 result.banks.push(bank);
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
