"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));

const matI=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(i===j?1:0))),tr=M=>M[0].map((_,i)=>M.map(x=>x[i])),mul=(A,B)=>A.map(a=>tr(B).map(b=>dot(a,b))),mv=(A,b)=>A.map(a=>dot(a,b)),eqmat=(A,B)=>A.every((a,i)=>a.every((x,j)=>x.eq(B[i][j]))),G=matI(5);
for(let k=1;k<5;k++)G[k][k]=q(-1);
const ip=v=>dot(v,mv(G,v));
function boost(k,b,sgn){let u=q(1n<<B(b)),inv=q(1).div(u),c=u.add(inv).div(2),s=u.sub(inv).div(2).mul(sgn),M=matI(5);M[0][0]=c;M[k][k]=c;M[0][k]=s;M[k][0]=s;return {M,u}}
function rot(a,b){let R=matI(5);R[a][a]=q(3,5);R[b][b]=q(3,5);R[a][b]=q(4,5);R[b][a]=q(-4,5);return R}

const range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<=0?a:b;
function bitFloor(x){let e=x.a.toString(2).length-x.b.toString(2).length,p=e>=0?q(1n<<B(e)):dyad(-e);return p.cmp(x)>0?e-1:e}
function pow2(e){return e>=0?q(1n<<B(e)):dyad(-e)}
function hit(p,s,t,d){return Math.floor(s/2**(d-p.j))===p.hp&&Math.floor(t/2**p.j)===p.vp}
let transforms=0,actualSigns=0,alternateCovectors=0,transformedMargins=0,bracketControls=0,pullbacks=0,chargeChecks=0,tailWindows=0,tailChecks=0;const banks=[];
for(let d of [3,4]){
 let n=2**d,S=range(d+1).map(j=>dyad(4*8**j)),A=[],Z=[],V=[];
 for(let s=0;s<n;s++){let a=q(1),z=0;for(let k=1;k<=d;k++)if((s>>(d-k))&1){a=a.add(S[k].mul(2));z+=18*8**(d-k)}A.push(a);Z.push(z);V.push(dyad(2*z))}
 let lam=dyad(4*Z[n-1]+12*8**d+10),l2=lam.pow(2),P=[];
 for(let j=0;j<=d;j++)for(let hp=0;hp<2**j;hp+=2)for(let vp=0;vp<2**(d-j);vp+=2){
  let X=A[hp*2**(d-j)].sub(S[j].pow(3).div(4)),Y=S[j].pow(2).div(dyad(Z[vp*2**j])),H=Y.pow(2),t=lam.mul(X),y=l2.mul(H),z=l2.mul(H.pow(2)),L=t.pow(2).add(y.pow(2)).add(z.pow(2)),pn=[q(1).add(L),t.mul(2),y.mul(2),z.mul(2),q(1).sub(L)];
  P.push({j,hp,vp,X,H,L,pn,f:[q(1),X,X.pow(2).add(l2.mul(H.pow(2).add(H.pow(4)))),H,H.pow(2)]});
 }
 const fmax=P.flatMap(p=>p.f.map(z=>z.abs())).reduce(max);
 let paths=d===3?[[2,0],[4,2]]:[[2,0]];
 let boosts=[];for(let k of [1,2,4])for(let b of (d===3?[4,512]:[16,50000])){let {M,u}=boost(k,b,k===4?-1:1);boosts.push({M,u})}
 for(let {M,u:kappa} of boosts){
  let Mi=mul(G,mul(tr(M),G));assert(eqmat(mul(Mi,M),matI(5)),"exact transformed inverse");transforms++;
  let PP=P.map(p=>({...p,mp:mv(M,p.pn)}));
  for(let [s,t] of paths){
   let a=A[s],vv=V[t],W=[a.pow(2),a.mul(-2),q(1),vv.mul(-2),vv.pow(2)],Gv=P.map(p=>dot(p.f,W)),truth=P.map(p=>hit(p,s,t,d)),deep=Math.max(...P.filter((p,i)=>truth[i]).map(p=>p.j)),di=P.findIndex((p,i)=>truth[i]&&p.j===deep),dp=P[di];
   assert(dp.hp>0&&dp.hp<2**deep-2,"interior deepest original query for control");
   let eps=pow2(bitFloor(Gv.map(x=>x.abs()).reduce(min))-bitFloor(fmax)-5),neg=Gv.filter((x,i)=>truth[i]).reduce(max),pos=Gv.filter((x,i)=>!truth[i]).reduce(min),shift=neg.add(pos).div(-2);
   let variants=[W.map((x,i)=>i===0?x.add(shift):x),W.map((x,i)=>i===2?x.add(eps):x),W.map((x,i)=>i===4?x.sub(eps):x)];
   for(let CW of variants){
    let oldq=[l2.mul(CW[0]).add(CW[2]).div(2),lam.mul(CW[1]).div(2),CW[3].div(2),CW[4].div(2),l2.mul(CW[0]).sub(CW[2]).div(2)],newq=mv(tr(Mi),oldq),N=norm(newq.slice(1));alternateCovectors++;
    let Fs=PP.map(p=>dot(newq,p.mp));for(let i=0;i<PP.length;i++){assert(Fs[i].eq(dot(oldq,pnSafe(PP[i])))&&Fs[i].cmp(0)===(truth[i]?-1:1),"actual noncanonical transformed sign");actualSigns++}
    let l=P.findIndex(p=>p.j===deep&&p.vp===dp.vp&&p.hp===dp.hp-2),r=P.findIndex(p=>p.j===deep&&p.vp===dp.vp&&p.hp===dp.hp+2),dl=dp.X.sub(P[l].X),dr=P[r].X.sub(dp.X),D=dl.add(dr);
    assert(Fs[di].mul(D).eq(Fs[l].mul(dr).add(Fs[r].mul(dl)).sub(CW[2].mul(l2).mul(D).mul(dl).mul(dr))),"exact transformed representative pullback interpolation");bracketControls++;
    let bound=kappa.pow(2).mul(l2).mul(S[deep-1]).mul(4);
    assert(Fs[di].pow(2).cmp(bound.pow(2).mul(N).mul(PP[di].mp[0].pow(2)))<=0,"true actual new transformed margin upper");transformedMargins++;
   }
   if(deep<4)continue;
   for(let jp of [v(1,0,0,0,0),v(0,0,1,0,0),v(0,0,0,0,1)]){
    let nu=mv(tr(M),jp),w=[nu[0].add(nu[4]).div(l2),nu[1].mul(2).div(lam),nu[0].sub(nu[4]),nu[2].mul(2),nu[3].mul(2)],cf=[w[0].add(w[1].mul(a)).add(w[2].mul(a.pow(2))),w[1].neg().sub(w[2].mul(a).mul(2)),w[2],w[3].div(vv),w[4].add(w[2].mul(l2)).div(vv.pow(2)),w[2].mul(l2).div(vv.pow(4))];
    for(let p of PP.filter(p=>p.j<=deep-3&&hit(p,s,t,d))){
     let Del=a.sub(p.X),h2=p.H.mul(vv),terms=[cf[0],cf[1].mul(Del),cf[2].mul(Del.pow(2)),cf[3].mul(h2),cf[4].mul(h2.pow(2)),cf[5].mul(h2.pow(4))],F=sum(terms);
     assert(F.mul(l2).eq(dot(jp,p.mp)),"exact transformed affine restriction pullback");pullbacks++;
     let m=terms.map(z=>z.abs()).filter(z=>z.cmp(0)>0).sort((x,y)=>-x.cmp(y)),exc=false;
     for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)if(m[i].cmp(m[j].mul(16))<=0)exc=true;
     if(exc)continue;let E=q(1n<<B(Math.floor(75*4*8**deep/896))).div(kappa.pow(4)).div(1n<<20n);
     assert(F.abs().cmp(E.mul(kappa.pow(2)).mul(S[deep-1]).mul(4).mul(p.mp[0]))>=0,"exact simultaneous noncanonical transformed charge");chargeChecks++;
    }
   }
  }
 }
 banks.push({d,rows:P.length,queryPaths:paths.length,boosts:boosts.length});
}
function pnSafe(p){return p.pn}
for(let k=0;k<500;k++){let b=1n<<B(k),j=4;while(75n*4n*8n**B(j)/896n-4n*b-20n<B(Math.ceil(Math.log2(j+1))))j++;assert(j<=Math.ceil(k/3)+4,"loglog simultaneous escape cutoff");tailWindows++;
 for(let u=j;u<=j+80;u++){assert(75n*4n*8n**B(u)/896n-4n*b-20n>=B(Math.ceil(Math.log2(u+1))),"all deeper charge inequalities");tailChecks++}
}
const result={transforms,actualSigns,alternateCovectors,transformedMargins,bracketControls,pullbacks,chargeChecks,tailWindows,tailChecks,banks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
