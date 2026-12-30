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

const E4=Array.from({length:4},(_,i)=>v(...Array.from({length:4},(_,j)=>i===j?1:0))),sym=(a,b)=>add(out(a,b),out(b,a)),first=E4[0],T1=E4[1],T2=E4[2],R0=E4[3],Piv=[out(first,first),sym(first,T1),sym(first,T2),add(sym(first,R0),out(T1,T1))],Other=[sym(T1,T2),sub(out(T2,T2),out(T1,T1)),sym(T1,R0),sym(T2,R0),out(R0,R0)],zeros=n=>Array(n).fill(q(0)),lin=(z,rows)=>rows.reduce((a,r,i)=>add(a,scale(r,z[i])),zeros(rows[0].length)),Pstd=[v(1,0,0,1),v(0,2,0,0),v(0,0,2,0),v(1,0,0,-1)];
const result={banks:[],actualRankChecks:0,normalizedRankChecks:0,fullFirstJetLimitChecks:0,actualAffineRowChecks:0,actualSphereChecks:0,normalizedSphereChecks:0,actualGramResidualChecks:0,normalizedGramResidualChecks:0,actualHeightIdentityChecks:0,actualChartIdentityChecks:0,actualNormalizedResidualBounds:0,actualPseudoinverseErrorBounds:0,actualNoiseBounds:0,actualSharedScoreIdentityChecks:0,nearNormalCoefficientChecks:0,newProjectiveChecks:0,newNoiseChecks:0,newBoundedNoiseCoefficientChecks:0,largeTransverseChecks:0,largeConstantChecks:0,newBallPowerChecks:0,newPositiveRadiusQueries:0,newNontrivialBanks:0,newBanks:[]};
function lcm(a,b){return a/fastgcd(a,b)*b}
function common(a){return a.reduce((m,z)=>lcm(m,z.b),1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'integer denominator');return z.a*(D/z.b)})}
function outI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
function dotI(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[k],a[i]]=[a[i],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'Bareiss');a[i][j]=z/d}a[i][k]=0n}d=p}return s*a[n-1][n-1]}
function transform(M,cols){let r=zeros(cols[0].length**2);for(let i=0;i<cols.length;i++)for(let j=0;j<cols.length;j++){let a=M[i*cols.length+j];if(!a.eq(0))r=add(r,scale(out(cols[i],cols[j]),a))}return r}
function sr4(M){return M[0].neg().add(M[5]).add(M[10]).add(M[15])}
function basisGram(W){let WI=W.map(x=>raw(x,common(x))),G=WI.map(x=>WI.map(y=>dotI(x,y))),dg=det(G);A(dg>0n,'actual exact Gram determinant positive');return {WI,G,dg}}
function dsq(X,B){
 let XD=common(X),V=outI(raw(X,XD),raw(X,XD)),vg=B.WI.map(w=>dotI(w,V)),aug=B.G.map((row,i)=>[...row,vg[i]]);aug.push([...vg,dotI(V,V)]);let num=det(aug),den=B.dg*XD**4n;A(num>=0n,'actual squared residual nonnegative');return {num,den};
}
function ratioBound(w,D,scale,C,msg){A(w.a*D.den*scale.b<=B(C)*D.num*scale.a*w.b,msg)}
function rotated(e,i,j,p){let d=q(1).add(p.pow(2)),c=q(1).sub(p.pow(2)).div(d),s=p.mul(2).div(d);return e.map(x=>{let y=x.slice();y[i]=c.mul(x[i]).sub(s.mul(x[j]));y[j]=s.mul(x[i]).add(c.mul(x[j]));return y})}
for(let L of [4,8,20,40,80])for(let or of [0,1]){
 let s=dyad(L),r=s.mul(2).div(q(1).add(s.pow(2))),d=q(1).sub(s.pow(2)).div(q(1).add(s.pow(2))),r2=r.pow(2),frame=or?rotated(rotated(E4,0,3,q(1,3)),1,2,q(-2,5).add(s)):E4,[e1,e2,e3,n]=frame,a=add(scale(n,d.neg()),scale(e3,r)),eh=add(scale(n,r),scale(e3,d)),xp=add(scale(n,d),scale(e3,r)),xm=sub(scale(n,d),scale(e3,r)),
 J=[v(1,...xp),v(0,...scale(e1,r.mul(2))),v(0,...scale(e2,r.mul(2))),v(1,...xm)],XL=v(1,...n),DL=z=>sym(XL,v(0,...z));
 let eta=or?r.pow(2):q(0),ell=Array.from({length:5},(_,i)=>Array.from({length:4},(_,j)=>eta.mul(q(((i+2)*(j+3)+2)%11-5,16)))),Bh=Piv.map((M,j)=>Other.reduce((a,P,i)=>add(a,scale(P,ell[i][j])),M)),W=Bh.map(M=>transform(M,J)),Wnorm=Bh.map(M=>transform(M,Pstd)),
 WB=basisGram(W),NB=basisGram(Wnorm);
 A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'actual physical rank-four space and sphere relation');result.actualRankChecks++;
 A(rank(Wnorm)===4&&Wnorm.every(M=>sr4(M).eq(0)),'actual normalized S2 evaluation four-space');result.normalizedRankChecks++;
 let limit=[out(XL,XL),DL(e1),DL(e2),DL(e3)],scaled=[W[0],scale(W[1],q(1).div(r.mul(2))),scale(W[2],q(1).div(r.mul(2))),scale(sub(W[3],scale(W[0],q(2))),q(1).div(r.mul(-2)))];
 for(let j=0;j<4;j++){A(norm(sub(scaled[j],limit[j])).cmp(r2.mul(1024))<=0,'actual independent rescaled basis tends to true complete first jet at plane normal');result.fullFirstJetLimitChecks++}
 let fc=W.map(M=>[M[0],M[5],M[10],M[15],M[20]]);
 A(rank(fc)===4&&fc.every(X=>dot(n,X.slice(1)).eq(d.mul(X[0]))),'actual unique collapsing affine row given by first column');result.actualAffineRowChecks++;
 let a3=ell[1][3],alpha=q(1).div(q(1).sub(a3)),beta=ell[1].slice(0,3).map(v=>v.mul(alpha)),sites=0,newSignSets=new Map;
 for(let sz of [s,q(1,20)])for(let i of [-3,0,2])for(let j of [-2,1,3]){
   let u=sz.mul(q(i,2)),v0=sz.pow(2).mul(q(j,2)),w=sz.pow(3).mul(q(i+j,4)),L0=u.pow(2).add(v0.pow(2)),Dbar=q(1).add(L0).add(d.mul(w).mul(2)).add(w.pow(2)),rawz=add(add(scale(e1,u),scale(e2,v0)),scale(eh,d.add(w))),x=scale(add(scale(rawz,r.mul(2)),scale(a,r2.sub(norm(rawz)))),q(1).div(Dbar)),X=v(1,...x),Z=v(1,u,v0,L0),Y=scale(lin(Z,Pstd),q(1).div(q(1).add(L0))),Dx=dsq(X,WB),Dy=dsq(Y,NB);
   A(norm(x).eq(1),'actual full S3 rational sphere');result.actualSphereChecks++;
   A(norm(Y.slice(1)).eq(1)&&Y[0].eq(1),'same-key actual normalized S2 point');result.normalizedSphereChecks++;result.actualGramResidualChecks++;result.normalizedGramResidualChecks++;
   A(Dbar.mul(dot(n,x).sub(d)).eq(r2.mul(w).mul(2)),'literal actual scaled full stereographic height');result.actualHeightIdentityChecks++;
   A(vecEq(scale(X,Dbar),add(lin(v(1,u,v0,L0.add(d.mul(w).mul(2)).add(w.pow(2))),J),scale(v(0,...eh),r.mul(w).mul(2)))),'actual full chart vector identity');result.actualChartIdentityChecks++;
   let scale2=q(1).div(r.pow(4));
   A(Dy.num*Dx.den*scale2.b<=4096n*Dx.num*Dy.den*scale2.a,'actual normalized Gram residual <= constant actual residual / r^2');result.actualNormalizedResidualBounds++;
   let KX=v(q(1).add(d.mul(dot(n,x))).div(q(1).add(d.pow(2))),dot(e1,x).div(r),dot(e2,x).div(r),dot(e3,x).div(r));ratioBound(norm(sub(KX,Y)),Dx,scale2,65536,'true canonical pseudo inverse chart error bounded by original scaled residual');result.actualPseudoinverseErrorBounds++;
   let eL=L0.sub(alpha.mul(u.pow(2))).sub(beta[0]).sub(beta[1].mul(u)).sub(beta[2].mul(v0)),H2=eL.add(w.pow(2)).div(alpha);
   ratioBound(w.pow(2).add(H2.pow(2)),Dx,scale2,1<<18,'actual two scalar shared error ordinates against original residual / r^2');result.actualNoiseBounds++;
   for(let [nn,bet,kk] of [[q(1,2),v(q(1,4),q(-1,2),q(1,4)),q(1,3)],[q(-1,2),v(q(-1,3),q(1,4),q(1,2)),q(-1,2)],[q(1,4),v(0,q(1,4),q(-1,4)),q(1,2)]]){
      let nq=add(scale(n,nn),scale(lin(bet,[e1,e2,e3]),r)),k=d.mul(nn).add(r2.mul(kk)),A0=dot(nq,xp).sub(k).div(r2),A1=dot(nq,e1).mul(2).div(r),A2=dot(nq,e2).mul(2).div(r),C=dot(nq,xm).sub(k).div(r2),D0=dot(nq,eh).mul(2).div(r),
      score=A0.add(C.mul(beta[0])).add(A1.add(C.mul(beta[1])).mul(u)).add(A2.add(C.mul(beta[2])).mul(v0)).add(C.mul(alpha).mul(u.pow(2).add(H2))).add(D0.add(C.mul(d).mul(2)).mul(w)),actual=Dbar.mul(dot(nq,x).sub(k)).div(r2);
      A(score.eq(actual),'actual original physical score true denominator, exact near-normal parabolic form');result.actualSharedScoreIdentityChecks++;
      A(norm(nq).cmp(1)<=0&&norm(sub(nq,scale(n,nn))).cmp(r2.mul(4))<=0&&[A0,A1,A2,C,D0].every(a=>a.abs().cmp(16)<=0)&&Dbar.cmp(q(1,2))>=0&&Dbar.cmp(2)<=0,'actual uniformly bounded near-normal score coefficients and denominator');result.nearNormalCoefficientChecks++;
   }

   // The new exact projective chart: retain an arbitrarily large genuine transverse normal.
   let et=q(1).add(d.mul(w)),tp=u.div(et),qp=v0.div(et),Hp=w.div(et),Sp=L0.add(w.pow(2)).add(d.mul(w)).div(et),
       Hp2=Sp.sub(alpha.mul(tp.pow(2))).sub(beta[0]).sub(beta[1].mul(tp)).sub(beta[2].mul(qp)).div(alpha);
   A(et.cmp(q(1,2))>0&&et.cmp(2)<0,'actual positive projective denominator');
   ratioBound(Hp.pow(2).add(Hp2.pow(2)),Dx,scale2,1<<22,'both transformed true projective noise ordinates bounded by actual scaled Gram residual');result.newNoiseChecks++;
   for(let [id,nn,bet,cp]of [[0,q(1,3),v(q(1,2),q(1,5),q(1,50)),q(-1,4)],[1,q(-1,3),v(q(-2,5),q(1,3),q(-1,50)),q(-1,8)],[2,q(1,2),v(q(1,3),q(-1,3),q(0)),q(-1,2)],[3,q(1,4),v(q(1,2),0,q(1,60)),q(1,4)]]){
     let nq=add(scale(n,nn),lin(bet,[e1,e2,e3])),k=dot(nq,xm).sub(r2.mul(cp)),K=dot(nq,xp).sub(k),A0=dot(nq,e1).mul(r).mul(2),B0=dot(nq,e2).mul(r).mul(2),C=dot(nq,xm).sub(k),E0=dot(nq,eh).mul(r).mul(2).add(C.mul(d).mul(2));
     A(E0.eq(d.mul(C).add(d.mul(K)).add(r2.mul(nn).mul(2))),'exact transverse linked height coefficient');
     let actual=Dbar.mul(dot(nq,x).sub(k)).div(r2.mul(et)),
     score=K.add(C.mul(beta[0])).add(A0.add(C.mul(beta[1])).mul(tp)).add(B0.add(C.mul(beta[2])).mul(qp)).add(C.mul(alpha).mul(tp.pow(2).add(Hp2))).add(r2.mul(nn).mul(2).mul(Hp)).div(r2);
     A(score.eq(actual)&&score.cmp(0)===dot(nq,x).sub(k).cmp(0),'exact actual transverse projective parabolic score and sign');result.newProjectiveChecks++;
     A(norm(nq).cmp(1)<=0&&C.div(r2).eq(cp)&&C.mul(alpha).div(r2).abs().cmp(2)<=0&&nn.mul(2).abs().cmp(1)<=0&&Dbar.div(et).cmp(q(1,4))>=0,'bounded two error coefficients and original margin transfer');result.newBoundedNoiseCoefficientChecks++;
     A(norm(bet).div(r2).cmp(q(1,32).div(r2))>=0,'genuinely transverse normal ratio grows as one/r');result.largeTransverseChecks++;
     if(id!==2&&L>=8) {A(K.div(r2).abs().cmp(1)>0,'large normalized constant from nonzero tangential e3 component');result.largeConstantChecks++}
     if(!newSignSets.has(id))newSignSets.set(id,new Set());newSignSets.get(id).add(dot(nq,x).sub(k).cmp(0));
     if(C.cmp(0)<0){
       let zeta=scale(rawz,q(1).div(r)),center=scale(lin(v(dot(nq,e1),dot(nq,e2),dot(nq,eh)),[e1,e2,eh]),q(1).div(C.neg())),
       R2=norm(center).add(dot(nq,a).sub(k).div(C.neg()));
       A(R2.cmp(0)>0,'true positive-radius bounded ball from opposite stereographic pole');result.newPositiveRadiusQueries++;
       let power=R2.sub(norm(sub(zeta,center)));A(power.mul(C.neg()).div(q(1).add(norm(zeta))).eq(dot(nq,x).sub(k)),'independent true transverse bounded ball power');result.newBallPowerChecks++;
     }
   }

   sites++;
 }
 result.banks.push({L,orientation:or,sites});let nontrivial=[...newSignSets.values()].filter(z=>z.has(-1)&&z.has(1)).length;result.newNontrivialBanks+=nontrivial;result.newBanks.push({L,orientation:or,queries:4,nontrivial})
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
