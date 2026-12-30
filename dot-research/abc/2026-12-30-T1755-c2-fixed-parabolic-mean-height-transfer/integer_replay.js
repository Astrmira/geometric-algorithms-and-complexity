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

const W=[V0,Ds[0],Ds[1],lift(U[0])];A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&rank([...W,Ds[2]])===5,'actual rank-four fixed W and independent missing tangent direction');
A(W.slice(0,3).every(M=>norm(comp(M)).eq(0))&&vecEq(comp(W[3]),out(U[0],U[0])),'exact exceptional compressed rankone');
 // Use the actual natural second jet (not its projection orthogonal to fulljet) in the local approximation.
const V2=add(out(U[0],U[0]),DV(scale(N,q(-1,2))));
A(rank([...W,V2])===4,'natural second jet belongs to fixed W');

function rawScale(a,U){return a.map(x=>{A(U%x.b===0n,'exact common dyadic denominator');return x.a*(U/x.b)})}
function common(a){return a.reduce((m,x)=>x.b>m?x.b:m,1n)}
function outerI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
const V0i=rawScale(V0,1n),D0i=rawScale(Ds[0],1n),D1i=rawScale(Ds[1],1n),V2i=rawScale(V2,2n);
let result={banks:[],rankChecks:3,actualSphereChecks:0,actualBaseMomentChecks:0,physicalRankResidualChecks:0,actualResidualMeanChecks:0,physicalCoefficientsChecks:0,abstractMarginChecks:0,exactPhysicalScoreIdentityChecks:0,physicalMarginSignChecks:0,intermediateRegimeChecks:0};
for(let L of [4,8,16,32,64,120,200,400]){
 let s=dyad(3*L+16),gs=dyad(L),TS=q(1n<<B(L)),QS=L%3===1?dyad(L):q(1n<<B(L)),gamma=gs.div(8),nu=s.pow(10),labels=[],meanH=q(0),meanExtras=q(0);
 for(let t=-3;t<=3;t++)for(let z=-1;z<=1;z++){
   let T=TS.mul(t),Q=QS.mul(z),H=gs.mul(q((t+3)*3+z+1===0?3:((t+z)%3),16)),u=v(T.mul(s.pow(4)),Q.mul(s.pow(7)),H.mul(nu)),U=common(u),ui=rawScale(u,U),S=ui.reduce((a,x)=>a+x*x,0n),E=4n*U*U+S,X=[E,...ui.map(x=>4n*U*x),4n*U*U-S],tt=X[1],qq=X[2],zz=X[3];
   A(X.slice(1).reduce((a,x)=>a+x*x,0n)===E*E,'actual rational S3 exact integer sphere identity');result.actualSphereChecks++;
   let V=outerI(X,X),M=V.map((x,i)=>2n*x-2n*E*E*V0i[i]-2n*tt*E*D0i[i]-2n*qq*E*D1i[i]-tt*tt*V2i[i]),err=M.reduce((a,z)=>a+abs(z),0n),bd=abs(zz)*E*E+abs(tt)**3n+qq*qq*E+abs(tt*qq)*E;
   A(err*E<=256n*bd,'actual full evaluation residual upper, integer numerator relative to fixed W Taylor element');result.physicalRankResidualChecks++;
   let extras=s.pow(2).mul(T.abs().pow(3)).add(s.pow(4).mul(Q.pow(2))).add(s.mul(T.mul(Q).abs())),bound=H.abs().add(extras).mul(nu).mul(128);
   A(err*bound.b<=2n*E*E*bound.a,'direct actual evaluation residual <= concrete uniform dyadic height-plus-product budget');result.actualResidualMeanChecks++;
   meanH=meanH.add(H.abs());meanExtras=meanExtras.add(extras);labels.push({T,Q,H,E,U,X});
 }
 let n=labels.length;A(meanH.div(n).cmp(gamma.mul(2))<=0&&meanExtras.div(n).cmp(gamma)<=0,'actual abstract mean height and scaled products budget');result.actualBaseMomentChecks++;
 for(let [a,b,c,d,k] of [[1,1,1,1,q(1,2)],[-2,1,1,q(1,2),q(3,2)],[0,-1,2,-1,q(5,2)],[-1,2,-1,1,q(-1,2)],[2,-2,1,-1,q(-3,2)],[0,1,-1,q(-1,2),q(1,2)],[-3,1,2,1,q(7,2)]]){
   let A0=gs.mul(a).div(TS),B0=gs.mul(b).div(QS),C0=gs.mul(c).div(TS.pow(2)),D0=q(d),k0=gs.mul(k),normal=v(s.pow(6).mul(A0),s.pow(3).mul(B0),D0,s.pow(2).mul(C0).mul(-2)),kp=normal[3].add(nu.mul(k0)),V=common([...normal,kp]),NN=rawScale([...normal,kp],V),gammaP=nu.mul(gamma).div(2);
   A(norm(normal).cmp(4)<=0,'actual physical normal squared norm <=4');result.physicalCoefficientsChecks++;
   if(!B0.eq(0)&&!C0.eq(0)){let bb=normal[1].abs().div(2),cc=s.pow(2).mul(C0.abs()).div(2);A(bb.pow(2).cmp(gammaP.mul(q(1n<<40n)))>0&&cc.pow(3).cmp(gammaP.mul(q(1n<<20n)))>0&&bb.cmp(dyad(20))<0&&cc.cmp(dyad(20))<0,'genuine tiny physical coefficients yet intermediate relative margin');result.intermediateRegimeChecks++}
   for(let z of labels){let f=A0.mul(z.T).add(B0.mul(z.Q)).add(C0.mul(z.T.pow(2))).add(D0.mul(z.H)).sub(k0),G=f.add(k0).add(C0.mul(s.pow(6)).mul(z.Q.pow(2))).add(C0.mul(s.pow(12)).mul(z.H.pow(2))),K=common([G,k0]),[GG,kk]=rawScale([G,k0],K),pred=4n*z.U*z.U*GG-kk*z.E,Pnum=z.X.slice(1).reduce((a,x,i)=>a+x*NN[i],0n)-NN[4]*z.E;
     A(f.abs().cmp(gamma)>=0,'original abstract strict margin');result.abstractMarginChecks++;
     A(Pnum*K*nu.b===pred*V*nu.a,'exact integer physical score identity to normalized feature score');result.exactPhysicalScoreIdentityChecks++;
     A(Pnum*f.a>0n&&abs(Pnum)*gammaP.b>=V*z.E*gammaP.a,'actual physical sign and margin certified by integer comparison');result.physicalMarginSignChecks++;
   }
 }
 result.banks.push({L,labels:n,scaleBits:3*L+16,tests:7,abstractHeightMeanRatio:meanH.div(n).div(gamma).str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
