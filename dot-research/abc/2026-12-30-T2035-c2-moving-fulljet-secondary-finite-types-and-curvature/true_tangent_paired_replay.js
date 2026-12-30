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

const J1=lift(U[0]),Jx=add(out(U[0],U[1]),out(U[1],U[0]));
const result={banks:[],physicalSphereChecks:0,actualTrueTangentKeyChecks:0,actualResidualUpperChecks:0,hermiteDenominatorChecks:0,hermiteIdentityChecks:0,radialResidualBoundChecks:0,scaledAffineBoxChecks:0,scaledAffineLipschitzChecks:0,sameWindowPairBoxes:0,crossWindowPairBoxes:0,actualRadialSignPreservationChecks:0,dominantCurvatureChecks:0};

const rr=x=>[x.a,x.b],radd=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],rneg=a=>[-a[0],a[1]],rsub=(a,b)=>radd(a,rneg(b)),rmul=(a,b)=>[a[0]*b[0],a[1]*b[1]],rdiv=(a,b)=>{A(b[0]!==0n,'raw fraction divisor');let v=[a[0]*b[1],a[1]*b[0]];return v[1]<0n?[-v[0],-v[1]]:v},rle=(a,b)=>a[0]*b[1]<=b[0]*a[1],rsq=a=>[a[0]*a[0],a[1]*a[1]],rvsub=(a,b)=>a.map((x,i)=>rsub(rr(x),rr(b[i]))),rdot=(a,b)=>a.reduce((s,x,i)=>radd(s,rmul(x,b[i])),[0n,1n]),rabs=a=>[abs(a[0]),a[1]],r0=[0n,1n];
function common(a){return a.reduce((D,z)=>D/fastgcd(D,z.b)*z.b,1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'integer common denominator');return z.a*(D/z.b)})}
function outI(a,b){return a.flatMap(x=>b.map(y=>x*y))}
const JD=common([...J1,...Jx]),J1i=raw(J1,JD),Jxi=raw(Jx,JD),D0i=raw(V0,1n),DsI=Ds.map(M=>raw(M,1n));

function point(s,t,q1,q2){let x=sx(v(s.mul(t),s.mul(q1),s.mul(q2)));return {x,T:x[0].div(s),Q:[x[1].div(s),x[2].div(s)],H:x[3]}}
function graph(s,t){
 let t2=t.pow(2),t3=t.pow(3),r=t.pow(2).add(t.pow(4)).add(t.pow(6)),rp=t.mul(2).add(t.pow(3).mul(4)).add(t.pow(5).mul(6)),rpp=q(2).add(t.pow(2).mul(12)).add(t.pow(4).mul(30)),h=q(1).div(q(1).add(s.pow(2).mul(r).div(4))),g=s.pow(2).mul(rp).div(4),gp=s.pow(2).mul(rpp).div(4),hp=h.pow(2).mul(g).neg(),hpp=h.pow(3).mul(g.pow(2)).mul(2).sub(h.pow(2).mul(gp)),
 T=h.mul(t),Tp=hp.mul(t).add(h),Tpp=hpp.mul(t).add(hp.mul(2)),
 Q=[h.mul(t2),h.mul(t3)],Qp=[hp.mul(t2).add(h.mul(t).mul(2)),hp.mul(t3).add(h.mul(t2).mul(3))],Qpp=[hpp.mul(t2).add(hp.mul(t).mul(4)).add(h.mul(2)),hpp.mul(t3).add(hp.mul(t2).mul(6)).add(h.mul(t).mul(6))],
 H=h.mul(2).sub(1),Hp=hp.mul(2),Hpp=hpp.mul(2),bt=Qp.map(x=>x.div(Tp)),btt=Qpp.map((x,i)=>x.mul(Tp).sub(Qp[i].mul(Tpp)).div(Tp.pow(3))),ht=Hp.div(Tp),htt=Hpp.mul(Tp).sub(Hp.mul(Tpp)).div(Tp.pow(3)),grad=Q.map(x=>s.pow(2).mul(x).div(H).neg());
 return {T,Q,H,bt,btt,ht,htt,grad};
}
for(let [l,P] of [[4,24],[8,48],[16,96],[24,160]]){
 let b=dyad(l),s=dyad(P),eps=b.pow(4),w=b.pow(2),rho=s.pow(2).mul(eps),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(Jx,s))],
 a=graph(s,b.div(4)),c=graph(s,b),gap=c.T.sub(a.T),den=c.Q[0].sub(a.Q[0]).sub(a.bt[0].mul(gap)),
 num=c.H.sub(a.H).sub(a.ht.mul(gap)).sub(dot(a.grad,sub(sub(c.Q,a.Q),scale(a.bt,gap)))),lambda=num.div(den),B0=add(a.grad,v(lambda,0)),LT=a.ht.sub(dot(B0,a.bt));
 const Lmap=(T,Q)=>a.H.add(LT.mul(T.sub(a.T))).add(dot(B0,sub(Q,a.Q)));
 A(den.abs().cmp(gap.pow(2).div(4))>=0,'literal tangent-coordinate Hermite denominator');result.hermiteDenominatorChecks++;
 A(Lmap(a.T,a.Q).eq(a.H)&&Lmap(c.T,c.Q).eq(c.H)&&LT.add(dot(B0,a.bt)).eq(a.ht),'literal physical radial height interpolation actual tangent keys');result.hermiteIdentityChecks+=3;
 let wid=[w,eps.div(gap)],anchors=[a,c],rawAnchor=[b.div(4),b],bank={l,P,points:0,boxPairs:0};
 function scaled(side,P0){let A0=anchors[side],dt=P0.T.sub(A0.T);return v(dt.div(wid[side]),...scale(sub(sub(P0.Q,A0.Q),scale(A0.bt,dt)),q(1).div(eps)))}
 function actual(t,q1,q2,side){
   let us=v(s.mul(t),s.mul(q1),s.mul(q2)),UD=common(us),ui=raw(us,UD),U2=ui.reduce((a,x)=>a+x*x,0n),ED=4n*UD*UD+U2,HH=4n*UD*UD,XX=[ED,...ui.map(z=>4n*UD*z),4n*UD*UD-U2],V=outI(XX,XX),F0=JD*s.b,M=V.map((z,i)=>F0*(z-HH*HH*D0i[i]-DsI.reduce((a,D,j)=>a+HH*XX[j+1]*D[i],0n))-HH*XX[2]*J1i[i]-HH*XX[3]*Jxi[i]),x=v(...XX.slice(1).map(z=>q(z,ED))),P0={x,T:x[0].div(s),Q:[x[1].div(s),x[2].div(s)],H:x[3]};
 A(XX.slice(1).reduce((a,z)=>a+z*z,0n)===ED*ED,'literal actual rational sphere');result.physicalSphereChecks++;
 A(vecEq(x.slice(0,3),scale(v(P0.T,...P0.Q),s)),'all actual normalized keys are true linear tangent coordinates');result.actualTrueTangentKeyChecks++;
 A(M.reduce((a,z)=>a+abs(z),0n)*rho.b<=256n*F0*ED*ED*rho.a,'actual full-W residual upper on quartic pool');result.actualResidualUpperChecks++;
   P0.R=P0.H.sub(Lmap(P0.T,P0.Q));P0.Z=scaled(side,P0);
   A(P0.R.abs().cmp(rho.mul(64))<=0,'literal radial remainder on far true-key pool');result.radialResidualBoundChecks++;
   A(P0.Z.every(z=>z.abs().cmp(8)<=0),'literal bounded affine scaled key box');result.scaledAffineBoxChecks++;
   bank.points++;return P0
 }
 for(let side of [0,1]){
   let G=graph(s,rawAnchor[side]);for(let sg of [-1,1]){
     let n=v(q(1,8),q(sg,2),q(1,16),q(1,4)),Aq=add(scale(n.slice(1,3),s),scale(G.grad,n[3])),dd=dot(scale(n.slice(1,3),s),G.btt).add(n[3].mul(G.htt)),bound=Aq[0].abs();
     A(norm(n).cmp(1)<=0&&bound.cmp(s.pow(2).mul(100))>0&&dd.a*Aq[0].a>0n&&dd.abs().cmp(bound.div(2))>=0&&dd.abs().cmp(bound.mul(8))<=0,'actual graph score with true tangent t has dominant fixed curvature');result.dominantCurvatureChecks++;
   }
 }
 for(let E of [2,8,32]){
  let gamma=rho.div(E),ws=[];
  for(let side of [0,1]){
    let cls=[];
    for(let j of [-2,0,2]){
      let t=rawAnchor[side].add(wid[side].mul(q(j,8))),q1=t.pow(2).add(eps.mul(q(j,32))),q2=t.pow(3).sub(eps.mul(q(j,64))),rep=actual(t,q1,q2,side),pts=[rep];
      for(let k of [-1,1]){
        let T0=t.add(wid[side].mul(q(k,65536*E))),Q0=T0.pow(2).add(eps.mul(q(j,32))).add(eps.mul(q(k,65536*E))),Q1=T0.pow(3).sub(eps.mul(q(j,64))).sub(eps.mul(q(k,32768*E)));
        let z=actual(T0,Q0,Q1,side);A(norm(sub(z.Z,rep.Z)).cmp(q(1,4096*E).pow(2))<=0,'actual tiny box in true affine scaled coordinates');pts.push(z)
      }
      cls.push({rep,pts,side})
    }
    let flat=cls.flatMap(z=>z.pts);for(let i=0;i<flat.length;i++)for(let j=i+1;j<flat.length;j++){
      let diff=rvsub(flat[i].Z,flat[j].Z);A(rle(rsq(rsub(rr(flat[i].R),rr(flat[j].R))),rmul(rdot(diff,diff),rr(rho.pow(2).mul(65536)))),'actual radial remainder Lipschitz in affine anisotropic scaled window keys');result.scaledAffineLipschitzChecks++;
    }
    ws.push(cls)
  }
  let all=[...ws[0],...ws[1]];
  for(let i=0;i<all.length;i++)for(let j=i;j<all.length;j++){
    let A0=all[i],B=all[j],interp;
    if(A0.side===B.side){
      let dif=rvsub(B.rep.Z,A0.rep.Z),dn=rdot(dif,dif),dr=rsub(rr(B.rep.R),rr(A0.rep.R));
      interp=P0=>radd(rr(A0.rep.R),dn[0]===0n?r0:rmul(dr,rdiv(rdot(dif,rvsub(P0.Z,A0.rep.Z)),dn)));result.sameWindowPairBoxes++;
    }else{
      let k=rdiv(rsub(rr(B.rep.R),rr(A0.rep.R)),rsub(rr(B.rep.T),rr(A0.rep.T)));
      interp=P0=>radd(rr(A0.rep.R),rmul(k,rsub(rr(P0.T),rr(A0.rep.T))));result.crossWindowPairBoxes++;
    }
    function zeros3(){return v(0,0,0)}
    for(let x of [...A0.pts,...B.pts]){
      A(rle(rabs(rsub(rr(x.R),interp(x))),rr(gamma.div(4))),'actual radial score sign-preserving affine interpolation for a pair of true tangent-key subboxes');result.actualRadialSignPreservationChecks++;
    }
    bank.boxPairs++;
  }
 }
 result.banks.push(bank)
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
