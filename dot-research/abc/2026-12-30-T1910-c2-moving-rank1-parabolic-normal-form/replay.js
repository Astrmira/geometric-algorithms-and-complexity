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

const E4=Array.from({length:4},(_,i)=>v(...Array.from({length:4},(_,j)=>i===j?1:0))),sym=(a,b)=>add(out(a,b),out(b,a)),first=E4[0],T1=E4[1],T2=E4[2],R0=E4[3],Piv=[out(first,first),sym(first,T1),sym(first,T2),add(sym(first,R0),out(T1,T1))],Other=[sym(T1,T2),sub(out(T2,T2),out(T1,T1)),sym(T1,R0),sym(T2,R0),out(R0,R0)];
const zeros=n=>Array(n).fill(q(0)),lin=(z,rows)=>rows.reduce((a,r,i)=>add(a,scale(r,z[i])),zeros(rows[0].length));
const result={banks:[],actualRankChecks:0,actualFirstColumnChecks:0,actualOutsidePlaneMatrixChecks:0,actualLeftInverseChecks:0,actualPivotChecks:0,actualSphereChecks:0,actualPlaneHeightIdentityChecks:0,actualResidualProjectionChecks:0,actualPlaneHeightBounds:0,relationBounds:0,parabolicScalarBounds:0,productAlgebraBounds:0,approxEigenBounds:0,commutatorBounds:0,scoreIdentityChecks:0,scoreCoefficientBounds:0};
function lcm(a,b){return a/fastgcd(a,b)*b}
function common(a){return a.reduce((m,z)=>lcm(m,z.b),1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'integer common denominator');return z.a*(D/z.b)})}
function doI(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function outI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[k],a[i]]=[a[i],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'Bareiss exact division');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function transform(M,cols){let r=zeros(cols[0].length**2);for(let i=0;i<cols.length;i++)for(let j=0;j<cols.length;j++){let a=M[i*cols.length+j];if(!a.eq(0))r=add(r,scale(out(cols[i],cols[j]),a))}return r}
function rotated(e,i,j,p){let d=q(1).add(p.pow(2)),c=q(1).sub(p.pow(2)).div(d),s=p.mul(2).div(d);return e.map(x=>{let y=x.slice();y[i]=c.mul(x[i]).sub(s.mul(x[j]));y[j]=s.mul(x[i]).add(c.mul(x[j]));return y})}
const one=E4[0],uvec=E4[1],vvec=E4[2],u2vec=E4[3];
for(let L of [4,8,20,40,80,160,320]){
  let p=dyad(L),d=p.mul(2).div(q(1).add(p.pow(2))),r=q(1).sub(p.pow(2)).div(q(1).add(p.pow(2))),k0=d.div(r);
  for(let orientation of [0,1,2]){
    let frame=E4;
    if(orientation!==0){frame=rotated(frame,0,2,q(1,3).add(p));frame=rotated(frame,1,3,q(orientation===1?-2:3,7).sub(p));if(orientation===2)frame=rotated(frame,0,3,q(-4,5))}
    let [ev,ew,n,e3]=frame,a=add(scale(n,d.neg()),scale(e3,r)),eh=add(scale(n,r),scale(e3,d));
    A(frame.every((x,i)=>norm(x).eq(1)&&frame.every((y,j)=>i===j||dot(x,y).eq(0)))&&norm(a).eq(1)&&norm(eh).eq(1)&&dot(a,eh).eq(0),'exact orbit moving plane frame');
    let J=[v(q(1).add(k0.pow(2)),...add(scale(eh,k0.mul(2)),scale(a,q(1).sub(k0.pow(2))))),v(0,...scale(ev,q(2))),v(0,...scale(ew,q(2))),v(1,...scale(a,q(-1)))],
    Kfun=Y=>{let Z0=Y[0].add(dot(Y.slice(1),a)).div(2);return v(Z0,dot(Y.slice(1),ev).div(2),dot(Y.slice(1),ew).div(2),Y[0].sub(q(1).add(k0.pow(2)).mul(Z0)))},
    KC=E.map(Kfun),N0=v(0,...eh),Vt=v(0,...ev),Vw=v(0,...ew);
    A(J.every((z,i)=>vecEq(Kfun(z),E4[i]))&&norm(Kfun(N0)).eq(0),'exact moving chart left inverse and outside direction kernel');result.actualLeftInverseChecks++;
    let ell=Array.from({length:5},(_,i)=>Array.from({length:4},(_,j)=>p.pow((i+j+orientation)%2+1).mul(q(((i+1)*(j+2)+orientation*3)%9-4,8))));
    let Bhat=Piv.map((M,j)=>Other.reduce((x,NN,i)=>add(x,scale(NN,ell[i][j])),M)),W=Bhat.map((M,j)=>add(transform(M,J),scale(sym(N0,j%2?Vt:Vw),p.pow(2).mul(q(j+1,8)))));
    A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'actual sphere restriction moving four-space');result.actualRankChecks++;
    let fc=W.map(M=>[M[0],M[5],M[10],M[15],M[20]]);
    A(rank(fc)===4&&fc.every(x=>dot(n,x.slice(1)).eq(d.mul(x[0]))),'actual unique moving affine first-column relation');result.actualFirstColumnChecks++;
    let Nrow=v(d.neg(),...n);A(W.some(M=>norm(v(...Array.from({length:5},(_,i)=>dot(M.slice(5*i,5*i+5),Nrow)))).cmp(0)>0),'actual moving W need not lie in symmetric square of its affine four-space');result.actualOutsidePlaneMatrixChecks++;
    for(let j=0;j<4;j++)A(vecEq(transform(W[j],KC),Bhat[j])&&[0,1,2,3].every(i=>Bhat[j][i].eq(i===j?1:0)),'actual pullback and exact graph pivot');result.actualPivotChecks++;
    let a3=ell[1][3],alpha=q(1).div(q(1).sub(a3)),beta=ell[1].slice(0,3).map(z=>z.mul(alpha)),Lvec=v(...beta,alpha),R=ell.map(z=>add(v(z[0],z[1],z[2],0),scale(Lvec,z[3]))),uv=R[0],vv=R[1],u3=scale(sub(sub(sub(R[2],scale(uvec,beta[0])),scale(u2vec,beta[1])),scale(uv,beta[2])),q(1).div(alpha)),u2v=scale(sub(sub(sub(R[3],scale(vvec,beta[0])),scale(uv,beta[1])),scale(vv,beta[2])),q(1).div(alpha));
    let bsq=lin(v(beta[0].pow(2),beta[0].mul(beta[1]).mul(2),beta[0].mul(beta[2]).mul(2),beta[1].pow(2),beta[1].mul(beta[2]).mul(2),beta[2].pow(2)),[one,uvec,vvec,u2vec,uv,vv]),
    u4=scale(sub(sub(R[4],scale(lin(beta,[u2vec,u3,u2v]),alpha.mul(2))),bsq),q(1).div(alpha.pow(2))),Mu=[uvec,u2vec,uv,u3],Mv=[vvec,uv,vv,u2v];
    const WI=W.map(x=>raw(x,common(x))),GW=WI.map(x=>WI.map(y=>doI(x,y))),detG=det(GW);A(detG>0n,'exact full Frobenius Gram');
    let sites=0;
    for(let i of [-3,-1,0,2])for(let j of [-2,1,3]){
      let u=p.mul(q(i,2)),vk=p.pow(2).mul(q(j,2)),z=p.pow(3).mul(q(i+j,4)),L0=u.pow(2).add(vk.pow(2)),ss=k0.add(z),zz=add(add(scale(ev,u),scale(ew,vk)),scale(eh,ss)),D=q(1).add(norm(zz)),x=scale(add(scale(zz,q(2)),scale(a,q(1).sub(norm(zz)))),q(1).div(D)),Z=v(1,u,vk,L0),D0=q(1).add(k0.pow(2)).add(L0),Xp=scale(lin(Z,J),q(1).div(D0)),xp=Xp.slice(1);
      A(norm(x).eq(1)&&norm(xp).eq(1)&&Xp[0].eq(1)&&dot(n,xp).eq(d),'actual full and projected rational sphere points');result.actualSphereChecks++;
      A(D.mul(dot(n,x).sub(d)).eq(r.mul(z).mul(2)),'exact actual moving affine plane-height identity using true denominator');result.actualPlaneHeightIdentityChecks++;
      let X=v(1,...x),XD=common(X),XX=outI(raw(X,XD),raw(X,XD)),vg=WI.map(w=>doI(w,XX)),aug=GW.map((row,k)=>[...row,vg[k]]);aug.push([...vg,doI(XX,XX)]);let num=det(aug),den=detG*XD**4n;
      A(num>=0n,'exact actual squared residual by augmented Gram determinant');result.actualResidualProjectionChecks++;
      function bound(val,C,msg){let qv=val;A(qv.a*den<=B(C)*num*qv.b,msg+' L='+L+' orientation='+orientation)}
      bound(z.pow(2),4096,'actual z square controlled by true residual');
      bound(norm(sub(x,xp)),4096,'actual physical move to plane sphere controlled by residual');result.actualPlaneHeightBounds+=2;
      for(let [j0,val] of [[0,u.mul(vk)],[1,vk.pow(2)],[2,u.mul(L0)],[3,vk.mul(L0)],[4,L0.pow(2)]]){
        bound(val.sub(dot(ell[j0],Z)).pow(2),8192,'actual projected relation bounded by original residual');result.relationBounds++;
      }
      let FF=v(1,u,vk,u.pow(2)),eL=L0.sub(dot(Lvec,FF)),H2=eL.add(z.pow(2)).div(alpha);
      bound(eL.pow(2),8192,'actual solved parabolic row residual');bound(H2.pow(2),65536,'actual shared curvature ordinate bounded by original residual');result.parabolicScalarBounds+=2;
      for(let [row,y] of [[uv,u.mul(vk)],[vv,vk.pow(2)],[u3,u.pow(3)],[u2v,u.pow(2).mul(vk)],[u4,u.pow(4)]]){bound(dot(row,FF).sub(y).pow(2),1<<20,'literal reduced finite multiplication relation');result.productAlgebraBounds++}
      let AU=Mu.map(row=>dot(row,FF)),AV=Mv.map(row=>dot(row,FF)),EU=sub(AU,scale(FF,u)),EV=sub(AV,scale(FF,vk));
      bound(norm(EU),1<<22,'actual approximate coordinate eigenvector u');bound(norm(EV),1<<22,'actual approximate coordinate eigenvector v');result.approxEigenBounds+=2;
      let com=sub(Mu.map(row=>dot(row,AV)),Mv.map(row=>dot(row,AU)));bound(norm(com),1<<24,'literal approximate commutator on actual evaluation');result.commutatorBounds++;
      for(let [nq,k] of [[scale(ev,q(1,2)),q(1,4)],[scale(n,q(3,4)),q(-1,4)],[scale(a,q(-1,2)),q(1,2)],[add(scale(ev,q(1,4)),add(scale(ew,q(-1,4)),scale(eh,q(1,2)))),q(-1,3)]]){
        let C0=dot(nq,a).neg().sub(k),A0=dot(nq,ev).mul(2).add(C0.mul(beta[1])),B0=dot(nq,ew).mul(2).add(C0.mul(beta[2])),Cstar=C0.mul(alpha),Dstar=dot(nq,eh).mul(2).add(k0.mul(C0).mul(2)),Kstar=dot(nq,add(scale(eh,k0.mul(2)),scale(a,q(1).sub(k0.pow(2))))).sub(k.mul(q(1).add(k0.pow(2)))).add(C0.mul(beta[0])),
        f=A0.mul(u).add(B0.mul(vk)).add(Cstar.mul(u.pow(2).add(H2))).add(Dstar.mul(z)).add(Kstar),
        f0=D.mul(dot(nq,x).sub(k));A(f.eq(f0),'exact actual score shared coefficient identity, true positive denominator');result.scoreIdentityChecks++;
        A(norm(nq).cmp(1)<=0&&D.cmp(1)>=0&&[A0,B0,Cstar,Dstar,Kstar].every(z=>z.abs().cmp(16)<=0),'uniform exact physical coefficient and denominator bound');result.scoreCoefficientBounds++;
      }
      sites++;
    }
    result.banks.push({L,orientation,sites})
  }
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
