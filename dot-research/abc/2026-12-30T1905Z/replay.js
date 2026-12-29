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


const one=q(1),zero=q(0),eps=q(1,1000),K=q(256);
function weight(t,i){let d=one;for(let j=0;j<t.length;j++)if(i!==j)d=d.mul(t[i].sub(t[j]));return one.div(d)}
function derivControl(H,Epow){
 let h=p2(-H),E=p2(Epow),L=K.mul(E).mul(h),gamma=h.pow(2),T=[0,1,3,4,7].map(v=>L.mul(v)),lowC=q(1),wins=[];
 for(let k=0;k<2;k++){let t=T.slice(k,k+4),w=t.map((_,i)=>weight(t,i)),v=t.map(x=>x.pow(3).mul(lowC));assert(dot(w,v).eq(lowC));let absW=Qsum(w.map(x=>x.abs()));assert(absW.mul(E).mul(h.pow(3)).cmp(q(1,100))<0);wins.push(absW.mul(E).mul(h.pow(3)).str())}
 let u=q(3,10),R1=t=>t.mul(u).add(q(1,7)),R2=t=>t.mul(q(-1,5)).add(q(-1,11)),U=u.add(q(1,5)),M=T.map(t=>R1(t).abs().add(R2(t).abs())),w=T.map((_,i)=>weight(T,i).abs()),W=Qsum(w);
 assert(dot(w,M).cmp(L.mul(W).mul(U).div(4))>=0&&L.mul(U).div(4).cmp(E.mul(h).mul(4))>0);
 return {H,E:E.str(),gapOverH:L.div(h).str(),lowErrorBounds:wins,highWeightedMOverWFloor1e6:dot(w,M).div(W).mul(1000000).floor().toString(),highLowerOverEH:L.mul(U).div(4).div(E.mul(h)).str()}
}
function make(H){
 let h=p2(-H),E=p2(H/4),gamma=h.pow(2),delta=E.mul(h.pow(3)),L=K.mul(E).mul(h),pts=[];
 for(let j=0;j<9;j++)for(let l=0;l<3;l++){
  let t=L.mul(2*j+1).add(L.mul(l).div(10)),zz=gamma.mul(q(((j*7+l*3)%11)-5,100)),er=delta.mul(q(((j*5+l)%9)-4,4)),y=er.div(t),LL=t.pow(2).add(y.pow(2)).add(zz.pow(2));
  assert(y.pow(2).add(zz.pow(2)).cmp(eps.pow(2).mul(gamma))<=0&&t.mul(y).eq(er)&&er.abs().cmp(delta)<=0);
  let den=one.add(LL),phys=[t.mul(2).div(den),y.mul(2).div(den),zz.mul(2).div(den),one.sub(LL).div(den)];assert(norm2(phys).eq(1));pts.push({t,y,z:zz,LL,phys,tile:j});
 }
 const cands=[];
 for(let cs of [-1,0,1])for(let bs=-3;bs<=3;bs++)for(let vx of [q(-1,8),zero,q(1,8)])for(let vy of [q(1,8),q(1,4)]){
  let c=q(cs,4),b=L.mul(bs).div(4),base=pts.map(p=>b.mul(p.t).add(c.mul(p.LL)).add(vx.mul(p.y)).add(vy.mul(p.z))),order=base.slice().sort((a,b)=>a.cmp(b));
  for(let j=1;j<order.length;j++)if(order[j].sub(order[j-1]).cmp(gamma.mul(4))>=0){let a=order[j].add(order[j-1]).div(-2),u=[b.div(2),vx.div(2),vy.div(2),a.sub(c).div(2)],off=a.add(c).div(2);assert(norm2(u).cmp(one)<=0);
   let mask=0,dsigns=[];for(let i=0;i<pts.length;i++){let p=pts[i],score=base[i].add(a),phys=dot(u,p.phys).add(off),approx=score.sub(c.mul(p.y.pow(2).add(p.z.pow(2))));assert(phys.eq(score.div(one.add(p.LL)))&&phys.abs().cmp(gamma)>=0&&approx.sign()===phys.sign());if(phys.sign()<0)mask|=1<<i;let dd=vy.mul(p.t).neg();assert(dd.sign()<0)}
   cands.push({mask,vx,vy});
  }
 }
 // Keep multiple distinct slope witnesses per trace to exercise high-slope pairs, but bound exact replay size.
 let by=new Map();for(let c of cands){let a=by.get(c.mask)||[];if(!a.some(v=>v.vx.eq(c.vx)&&v.vy.eq(c.vy)))a.push(c);by.set(c.mask,a)}
 let witnesses=[...by.values()].flat(),tiles=pts.reduce((a,p,i)=>{a[p.tile]=(a[p.tile]||0)|(1<<i);return a},[]),pairs=0,high=0,low=0,maxRuns=0;
 for(let i=0;i<witnesses.length;i++)for(let j=i+1;j<witnesses.length;j++){let a=witnesses[i],b=witnesses[j],d=a.vx.mul(b.vy).sub(a.vy.mul(b.vx));if(!d.sign())continue;let U=a.vy.abs().add(b.vy.abs()).div(d.abs());
  if(U.cmp(q(1,10))>=0)high++;else low++;let ap=a.mask&~b.mask,bp=b.mask&~a.mask,ra=0,rb=0;
  for(let tile of tiles){let na=ra,nb=rb;if(ap&tile)na=Math.max(ra,rb+1);if(bp&tile)nb=Math.max(rb,ra+1);ra=na;rb=nb}
  maxRuns=Math.max(maxRuns,ra,rb);assert(ra<5&&rb<5);pairs++;
 }
 let maxTileDiameter2=zero;for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)if(pts[i].tile===pts[j].tile)maxTileDiameter2=max(maxTileDiameter2,norm2(sub(pts[i].phys,pts[j].phys)));
 assert(maxTileDiameter2.cmp(L.pow(2).mul(100))<=0);
 let near=[];for(let j=1;j<=6;j++){let t=h.mul(j),r=delta.mul(q(j-3,4)),y=r.div(t),zz=zero,LL=t.pow(2).add(y.pow(2)),den=one.add(LL),p=[t.mul(2).div(den),y.mul(2).div(den),zero,one.sub(LL).div(den)];assert(t.mul(y).eq(r)&&norm2(p).eq(1)&&y.abs().cmp(eps.mul(h))<=0&&norm2(sub(p,[zero,zero,zero,one])).cmp(E.mul(h).pow(2).mul(100))<=0);near.push(p)};
 return {H,E:E.str(),nearLabels:near.length,points:pts.length,tiles:tiles.length,physicalCandidateWitnesses:cands.length,distinctMasks:by.size,distinctMaskSlopeWitnesses:witnesses.length,pairs,high,low,maxRuns,maxTileDiameterOverH2Floor:maxTileDiameter2.div(gamma).floor().toString(),exactPhysicalMarginSigns:cands.length*pts.length}
}
console.log(JSON.stringify({physicalBanks:[make(40),make(80)]},null,2));