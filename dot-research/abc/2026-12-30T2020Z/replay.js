"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}


const EPS=q(1,1024),BW=q(1,65536),ZERO=q(0),ONE=q(1);
function simp(x){return x.str()}
function chart(t,y,z){
 const L=Qsum([t.pow(2),y.pow(2),z.pow(2)]),den=ONE.add(L);
 const x=[t.mul(2).div(den),y.mul(2).div(den),z.mul(2).div(den),ONE.sub(L).div(den)];
 assert(norm2(x).eq(1),"unit sphere");
 return {t,y,z,L,x,ys:y.pow(2).add(z.pow(2))};
}
function rowPhysical(row){
 const [A,B,C,v,w]=row;
 return {a:[B.div(2),v.div(2),w.div(2),A.sub(C).div(2)],b:A.add(C).div(2)};
}
function score(row,x){const r=rowPhysical(row);return dot(r.a,x).add(r.b)}
function separated(row,x,gamma){
 const r=rowPhysical(row),v=dot(r.a,x).add(r.b);
 return norm2(r.a).sign()>0&&v.pow(2).cmp(gamma.pow(2).mul(norm2(r.a)))>=0;
}
function midbin(v,width){
 const i=v.div(width).floor();return {i,mid:q(i).add(q(1,2)).mul(width)};
}
function physRowFromCoeff(a,b){
 const [x,y,z,w]=a;return [b.add(w),x.mul(2),b.sub(w),y.mul(2),z.mul(2)];
}
function makeRows(sites,gamma){
 let out=[],vecs=[[0,0,0,1],[0,0,1,0],[0,0,1,1],[0,0,1,-1],[1,0,1,0],[-1,0,0,1],[0,1,1,0],[0,-1,0,1],[1,1,1,-1],[1,-1,-1,1]];
 for(let j=0;j<sites.length;j+=40)for(let v of vecs.slice(0,4))for(let shift of [-8,8]){
   const a=v.map(x=>q(x)),b=dot(a,sites[j].x).neg().add(gamma.mul(shift));
   out.push(physRowFromCoeff(a,b));
 }
 return out;
}
function virtual(J,hexp){
 const E=p2(8*J),h=p2(-hexp),gamma=h.pow(2),H=p2(J-hexp),Gamma=H.pow(2),K=p2(5*J),rho=p2(7*J).mul(gamma),delta=E.mul(h.pow(3));
 assert(E.eq(p2(J).pow(8))&&H.eq(h.mul(p2(J))),"virtual H");
 assert(rho.eq(K.mul(Gamma))&&delta.eq(K.mul(H.pow(3)))&&delta.eq(rho.mul(H)),"virtual identities");
 assert(Gamma.div(gamma).eq(p2(2*J))&&rho.div(gamma).eq(p2(7*J)),"cost powers");
 assert(p2(6*J).mul(ONE.add(q(J))).cmp(p2(7*J).mul(2))<=0,"log factor representative");
 return {J,hexp,E,h,gamma,H,Gamma,K,rho,delta};
}
function terminal(S,mode){
 const {J,E,h,gamma,H,delta}=S,ell=E.mul(h).mul(256);
 const T=ell.mul(p2(2*J)).mul(p2(14));
 assert(T.mul(2).cmp(q(1,8))<0);
 const g=(t)=>mode===0?ZERO:EPS.mul(H.pow(2)).mul(t.pow(2).div(T.mul(32)).add(t.pow(3).div(T.pow(2).mul(96))));
 const gp=(t)=>mode===0?ZERO:EPS.mul(H.pow(2)).mul(t.div(T.mul(16)).add(t.pow(2).div(T.pow(2).mul(32))));
 const g3=mode===0?ZERO:EPS.mul(H.pow(2)).div(T.pow(2).mul(16));
 assert(gp(T.mul(2)).cmp(EPS.mul(H.pow(2)))<=0&&g3.cmp(EPS)<=0,"virtual G derivatives");
 const P=t=>mode===0?[ONE,ZERO]:[q(-1),t],A=EPS.mul(H).div(-4),d=mode===0?q(0):ONE;
 const width=gamma.mul(BW),sites=[],cap=EPS.mul(H.pow(2)),pieces=new Map();
 let clipped=0,residualChecks=0,largeLift=0,largeDeriv=0,largeResid=0,diamChecks=0;
 for(let b=0;b<3;b++)for(let j=0;j<9;j++)for(let v=0;v<3;v++){
    let t=T.mul(q(4+b,4)).add(ell.mul(2*j)),z=EPS.mul(H).mul(v-1).div(4);
    const [p,qq]=P(t);
    let rawF=cap.mul(q(v-1,2)).add(delta.mul(q((j%3)-1,4)));
    if(mode===0&&v===2)rawF=cap.add(delta.div(2)); // true exact clipping in constant multiplier bank
    // True F=A+d t^3+p*y+q*z+G(t) = rawF.
    let y=rawF.sub(A).sub(d.mul(t.pow(3))).sub(qq.mul(z)).sub(g(t)).div(p),site=chart(t,y,z);
    assert(site.ys.cmp(EPS.pow(2).mul(H.pow(2)))<=0,"virtual Y");
    assert(rawF.abs().cmp(delta.add(cap))<=0,"original combined residual");
    // Test adaptive dominant component; use sign-sensitive clipping, no division by norm.
    assert(p.abs().cmp(qq.abs())>=0&&p.sign()!==0);
    let beta=rawF.div(p),beta0=max(cap.neg(),min(cap,beta));if(!beta.eq(beta0))clipped++;
    assert(rawF.sub(beta0.mul(p)).abs().cmp(delta)<=0);
    let lb=midbin(site.ys,width),rb=midbin(beta0,width),db=midbin(gp(t),width);
    const Gnew=g(t).sub(db.mid.mul(t)),Anew=A; // correction A'_1 t = db.mid*t - rb.mid*p
    const Fnew=Anew.add(db.mid.mul(t)).sub(rb.mid.mul(p)).add(d.mul(t.pow(3))).add(p.mul(y)).add(qq.mul(z)).add(Gnew);
    assert(Fnew.eq(rawF.sub(rb.mid.mul(p))),"exact corrected score identity");
    assert(Fnew.abs().cmp(delta.add(width.mul(p.abs())))<=0,"restored margin-sized residual");
    assert(gp(t).sub(db.mid).abs().cmp(width)<=0,"derivative bin");
    if(site.ys.cmp(gamma)>0)largeLift++; if(gp(t).cmp(gamma)>0)largeDeriv++;if(rawF.abs().cmp(gamma)>0)largeResid++;
    const id=[lb.i,rb.i,db.i].join("/");
    Object.assign(site,{lb,rb,db,Fnew,rawF,id,b,j,v,p,qq});
    if(!pieces.has(id))pieces.set(id,[]);pieces.get(id).push(site);sites.push(site);residualChecks++;
 }
 let spanChecks=0,maxPiece=0,spanningPieces=0;
 // G' is monotone on this full positive interval, so extrema at keys prove derivative bound on entire hull.
 for(let list of pieces.values()){
   maxPiece=Math.max(maxPiece,list.length);
   const lo=list.reduce((x,y)=>x.t.cmp(y.t)<=0?x:y),hi=list.reduce((x,y)=>x.t.cmp(y.t)>=0?x:y);
   assert(gp(lo.t).sub(lo.db.mid).abs().cmp(width)<=0&&gp(hi.t).sub(lo.db.mid).abs().cmp(width)<=0);
   spanChecks+=2;if(new Set(list.map(x=>x.j)).size>=5)spanningPieces++;
   // Virtual transverse stock still has true chart diameter O(Eh) inside a coarse key tile.
   for(let i=0;i<list.length;i++)for(let k=i+1;k<list.length;k++)if(list[i].b===list[k].b&&list[i].j===list[k].j){
      assert(norm2(sub(list[i].x,list[k].x)).cmp(ell.pow(2).mul(64))<=0,"coarse physical diameter");diamChecks++;
   }
 }
 // Independently check geometry on every full coarse key stock before the three bin cuts.
 for(let i=0;i<sites.length;i++)for(let k=i+1;k<sites.length;k++)if(sites[i].b===sites[k].b&&sites[i].j===sites[k].j){
   assert(norm2(sub(sites[i].x,sites[k].x)).cmp(ell.pow(2).mul(64))<=0,"full coarse physical diameter");diamChecks++;
 }
 assert(diamChecks>=81);
 const rows=makeRows(sites,gamma);let signChecks=0,accepted=0,nontrivial=0;
 for(let row of rows){
    if(!sites.every(s=>separated(row,s.x,gamma)))continue;accepted++;
    let signs=new Set();
    for(let site of sites){
      const [a,b,c,v,w]=row,old=score(row,site.x),newN=a.add(b.mul(site.t)).add(c.mul(site.t.pow(2).add(site.lb.mid))).add(v.mul(site.y)).add(w.mul(site.z));
      const oldN=old.mul(ONE.add(site.L));
      assert(oldN.eq(a.add(b.mul(site.t)).add(c.mul(site.L)).add(v.mul(site.y)).add(w.mul(site.z))),"physical numerator");
      assert(newN.sign()===old.sign(),"true literal sign survives L bin");
      assert(newN.pow(2).mul(4).cmp(gamma.pow(2).mul(norm2(rowPhysical(row).a)))>=0,"margin remains");
      signChecks++;signs.add(old.sign());
    }
    if(signs.size===2)nontrivial++;
 }
 assert(accepted>0&&nontrivial>0&&clipped===(mode===0?27:0),"nontrivial terminal control");
 return {J,mode,labels:sites.length,pieces:pieces.size,maxPiece,spanningPieces,clipped,residualChecks,spanChecks,largeLift,largeDeriv,largeResid,diamChecks,candidateRows:rows.length,accepted,nontrivial,signChecks};
}
function variable(S){
 const {J,hexp,E,h,gamma,rho}=S,t0=p2(-4),lam0=rho.div(t0.pow(4));
 const e=(7*J-2*hexp+16)/4;
 assert(Number.isInteger(e));
 const dl=p2(e);assert(dl.pow(4).eq(lam0));
 const powers=[[0],[1],[2,6,8],[3],[4]];
 const jet=(a,t)=>powers.map(ks=>Qsum(ks.map(k=>t.pow(k).mul(q(BigInt(k)**BigInt(a))))));
 const V=Array.from({length:5},(_,a)=>jet(a,t0).map((x,i)=>x.div(jet(0,t0)[i])));
 const c=solve(V,[ZERO,ZERO,ZERO,ZERO,ONE]),scaleJ=t0.pow(4),P=c.map((x,i)=>x.mul(scaleJ).div(jet(0,t0)[i]));
 for(let a=0;a<=4;a++)assert(dot(P,jet(a,t0)).eq(a===4?scaleJ:ZERO),"true inverse fourth jet");
 const PP=rowPhysical(P),U=norm2(PP.a);
 assert(U.cmp(q(1,4096))>=0&&U.cmp(q(4096))<=0,"physical slab normal");
 const sites=[],width=gamma.mul(BW);let jetChecks=0,slabChecks=0,projections=0,maxBin=null,minBin=null;
 for(let k=-5;k<=5;k++)for(let v=-1;v<=1;v++){
   const t=t0.mul(ONE.add(dl.mul(q(k,16)))),f=jet(0,t),lam=rho.div(t.pow(4));
   const y=f[3].mul(ONE.add(lam.mul(q(v,16)))),z=f[4].mul(ONE.add(lam.mul(q((k+v)%3,16))));
   const s=chart(t,y,z),H=[ONE,t,s.L,y,z];
   for(let i=0;i<5;i++){assert(H[i].sub(f[i]).abs().cmp(lam.mul(f[i]))<=0,"variable jet error");jetChecks++;}
   const zval=score(P,s.x); assert(zval.pow(2).cmp(rho.pow(2).mul(U).mul(256))<=0,"actual rho slab");slabChecks++;
   const B=midbin(zval,width);const xp=add(s.x,scale(PP.a,B.mid.sub(zval).div(U)));
   assert(score(P,xp).eq(B.mid),"rounded projection flat");
   assert(norm2(sub(xp,s.x)).cmp(gamma.pow(2).div(16))<=0,"actual precision projection");
   maxBin=maxBin===null||B.i>maxBin?B.i:maxBin;minBin=minBin===null||B.i<minBin?B.i:minBin;
   Object.assign(s,{xp,B});sites.push(s);projections++;
 }
 const ratio=rho.div(gamma),bspan=q(maxBin-minBin+1n);
 assert(bspan.cmp(ratio.mul(2**26))<=0,"only rho/gamma bins");
 const rows=makeRows(sites,gamma);let accepted=0,signChecks=0,nontrivial=0;
 for(let row of rows){
   if(!sites.every(s=>separated(row,s.x,gamma)))continue;accepted++;let signs=new Set();
   for(let s of sites){let before=score(row,s.x),after=score(row,s.xp);assert(before.sign()===after.sign());signChecks++;signs.add(before.sign())}
   if(signs.size===2)nontrivial++;
 }
 assert(accepted&&nontrivial);
 return {J,labels:sites.length,jetChecks,slabChecks,projections,actualBinSpan:bspan.str(),allowedScale:ratio.str(),candidateRows:rows.length,accepted,nontrivial,signChecks};
}
function layers(){
 let m=24,ps=[],mom=ZERO,roots=ZERO;
 for(let j=1;j<=m;j++){
    let p=p2(-11*j).div(q(j*j)),E=p2(8*j),B=p2(7*j),r=p2(-2*j).div(q(j));
    assert(r.pow(2).eq(p.mul(B)));ps.push(p);mom=mom.add(p.mul(E));roots=roots.add(r);
 }
 const p0=ONE.sub(Qsum(ps));assert(p0.sign()>0);
 assert(mom.add(p0).cmp(2)<=0&&roots.cmp(q(1,3))<0,"exact first-moment allocation control");
 return {nonzeroErrorLayers:m,meanBelowTwo:true,tailAllocationRootSumBelowOneThird:true};
}
const scales=[virtual(12,216),virtual(16,280)];
function disconnected(S){ const A=EPS.mul(S.H.pow(2)),w=BW.mul(S.gamma),a=A.div(4),m=midbin(a,w); assert(a.sub(m.mid).abs().cmp(w)<=0);assert(m.mid.abs().cmp(w)>0);return {sameBinEndpoints:true,midpointOutsideBin:true,connectedBranchesRequired:2}; }
const out={disconnected:scales.map(disconnected),terminals:scales.flatMap(s=>[terminal(s,0),terminal(s,1)]),variable:scales.map(variable),layers:layers()};
console.log(JSON.stringify(out,null,2));
