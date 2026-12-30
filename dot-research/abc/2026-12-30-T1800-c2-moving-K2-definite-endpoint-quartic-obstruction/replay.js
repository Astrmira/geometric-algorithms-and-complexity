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

const J1=lift(U[0]),J2=lift(U[1]),Jx=add(out(U[0],U[1]),out(U[1],U[0])),JM=add(J1,Jx),JP=add(J1,J2);
const result={banks:[],rankChecks:0,movingRankChecks:0,actualSphereChecks:0,compressedTangentIdentityChecks:0,actualResidualUpperChecks:0,actualResidualLowerChecks:0,exactModelGraphChecks:0,physicalDeterminantIdentityChecks:0,vandermondeVolumeChecks:0,areaScaleChecks:0,distinctQuartupleChecks:0};
for(let [J,type] of [[JM,"indefinite"],[JP,"definite"]]){
 let W=[V0,Ds[0],Ds[1],J],C=comp(J);
 A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&rank([...W,...Ds])===5,'real rank4 limiting system, actual tangent kernel2');result.rankChecks++;
 A(W.slice(0,3).every(M=>norm(comp(M)).eq(0)),'base and first tangents compress zero');result.rankChecks++;
 A((type==="indefinite"?q(-1):q(1)).eq(C[6].mul(C[12]).sub(C[7].pow(2))),'exact specified tangent block determinant sign');result.rankChecks++;
 A(rank([out(U[0],U[0]),out(U[1],U[1]),Jx,C])===3,'compression line inside full tangent symmetric square');result.rankChecks++;
}
function g(a,b){return fastgcd(a,b)}
function lcm(a,b){return a/g(a,b)*b}
function common(a){return a.reduce((m,z)=>lcm(m,z.b),1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'common denominator');return z.a*(D/z.b)})}
function outI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
function* comb(n,k,s=0,a=[]){if(!k){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
function det(M){if(!M.length)return 1n;let z=0n;for(let j=0;j<M.length;j++)z+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(r=>[...r.slice(0,j),...r.slice(j+1)]));return z}
const JD=common([...J1,...JM,...JP]),J1i=raw(J1,JD),JMi=raw(JM,JD),JPi=raw(JP,JD),V0i=raw(V0,1n),D1i=raw(Ds[0],1n),D2i=raw(Ds[1],1n);
for(let [L,P] of [[6,24],[10,42],[24,72],[60,160],[120,320],[320,750],[600,1500]]){
 let b=dyad(L),s=dyad(P),S=s.b;
 for(let typ of ["indefinite","definite"]){
  let J=typ==="indefinite"?JM:JP,Ji=typ==="indefinite"?JMi:JPi,W=[V0,Ds[0],add(Ds[1],scale(J1,s)),J];
  A(rank(W)===4&&W.every(M=>sr(M).eq(0))&&rank([...W,...Ds])===6,'actual moving system, at north exact tangent kernel1');result.movingRankChecks++;
  for(let M of (typ==="indefinite"?[1,2,3,4]:[1])){
   let C=1n;while(C<B(3*M+1))C*=2n;let labels=[];
   for(let a=1;a<=3*M+1;a++){
      let c=q(a,C),u0=b.mul(c),t=u0,z;
      if(typ==="indefinite"){z=t.pow(2).div(q(1).add(t)); A(t.pow(2).sub(z).sub(t.mul(z)).eq(0),'exact quartic graph eliminated first equation');}
      else{let den=q(1).sub(u0.pow(2));t=u0.div(den);z=u0.pow(2).div(den);A(t.pow(2).sub(z.pow(2)).sub(z).eq(0),'exact definite cubic graph eliminated first equation');}
      result.exactModelGraphChecks++;
      let u=[s.mul(t),s.mul(z),q(0)],U=common(u),ui=raw(u,U),K0=ui.reduce((a,x)=>a+x*x,0n),E=4n*U*U+K0,H=4n*U*U,X=[E,...ui.map(k=>4n*U*k),4n*U*U-K0];
      A(X.slice(1).reduce((a,x)=>a+x*x,0n)===E*E,'actual S3 rational sphere identity');result.actualSphereChecks++;
      let V=outI(X,X),F=JD*S,Pcoef=typ==="indefinite"?X[1]*X[2]:X[2]*X[2],
          R=V.map((v,i)=>F*(v-H*H*V0i[i]-H*X[1]*D1i[i]-H*X[2]*D2i[i])-H*X[2]*J1i[i]-S*Pcoef*Ji[i]),D=F*E*E;
      let E11=q(0),E12=typ==="definite"?t.mul(z):q(0),E22=typ==="indefinite"?z.pow(2):q(0),nu=s.pow(2);
      for(let [N,k] of [[R[6],E11],[R[7],E12],[R[12],E22]]){let r=k.mul(nu);A(N*E*E*r.b===D*H*H*r.a,'literal exact compressed quartic/cubic normalized tangent block');result.compressedTangentIdentityChecks++}
      let n=typ==="indefinite"?4:3,upper=nu.mul(b.pow(n)),lower=nu.mul(u0.pow(n)),key=typ==="indefinite"?R[12]:R[7];
      A(R.reduce((a,x)=>a+abs(x),0n)*upper.b<=256n*D*upper.a,'actual full residual against explicit W vector uniformly bounded by scale');result.actualResidualUpperChecks++;
      A(abs(key)*lower.b*4n>=D*lower.a,'annihilating exact tangent residual coordinate supplies scale lower bound');result.actualResidualLowerChecks++;
      // Check directly the two smaller coordinate spreads used in the 3D area bound.
      let bound0=s.mul(b).mul(4),bound1=s.mul(b.pow(2)).mul(4),bound2=nu.mul(b.pow(2)).mul(8);
      A(abs(X[1])*bound0.b<=E*bound0.a&&abs(X[2])*bound1.b<=E*bound1.a&&abs(X[4]-E)*bound2.b<=E*bound2.a,'actual physical coordinate spreads for determinant-to-plane bound');result.areaScaleChecks++;
      let keys=[q(1),t,z,t.pow(2).add(z.pow(2))],K=common(keys),RR=raw(keys,K);labels.push({t,z,c,E,H,X,K,RR});
   }
   let quadruples=0;
   if(typ==="indefinite")for(let ix of comb(labels.length,4)){
      let A0=ix.map(i=>labels[i]),M0=A0.map(z=>[z.E,z.X[1],z.X[2],z.X[4]-z.E]),K0=A0.map(z=>z.RR),
      dX=det(M0),dK=det(K0),prodK=A0.reduce((a,z)=>a*z.K,1n),prodH=A0.reduce((a,z)=>a*z.H,1n),prodE=A0.reduce((a,z)=>a*z.E,1n);
      A(2n*dX*prodK*S**4n===-dK*prodH,'exact physical determinant identity to actual rational keys');result.physicalDeterminantIdentityChecks++;
      A(dX!==0n,'every four real sites noncoplanar');result.distinctQuartupleChecks++;
      let vand=q(1);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)vand=vand.mul(A0[j].c.sub(A0[i].c));
      let bd=s.pow(4).mul(b.pow(6)).mul(vand).div(8);
      A(abs(dX)*bd.b>=prodE*bd.a,'all physical tetra determinants lower bounded at Vandermonde scale');result.vandermondeVolumeChecks++;quadruples++;
   }
   result.banks.push({kind:typ,scaleBits:P,keyBits:L,M,labels:labels.length,quadruples});
  }
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
