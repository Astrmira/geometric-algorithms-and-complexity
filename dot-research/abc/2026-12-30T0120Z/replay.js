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
function run(name,original,gamma,outlier){
  let P=[];
  for(const a of original){
    P.push(a);
    const j=a.findIndex(x=>x.eq(0));assert(j>=0);
    const t=gamma.div(16);
    P.push(rot(a,unit(j),t),rot(a,unit(j),t.neg()));
  }
  if(outlier)P.push(Array(4).fill(q(1,2)),[q(-1,2),q(1,2),q(1,2),q(1,2)]);
  P=[...new Map(P.map(p=>[p.map(x=>x.str()).join(","),p])).values()];
  assert(P.every(p=>norm2(p).eq(1)),"actual S^3");
  const E=original.map(ev),G=gram(E),r=E.length,V=P.map(ev);
  const proj=V.map(v=>solve(G,E.map(a=>dot(a,v))));
  const res=V.map((v,i)=>sub(v,E.reduce((a,b,j)=>add(a,scale(b,proj[i][j])),Array(14).fill(q(0)))));
  const er=res.map(t=>q(1).add(l1(t).div(gamma))),W=proj.map((a,i)=>a.map(v=>v.div(er[i])));
  let best=null,basis=null,volumeChecks=0;
  comb(P.length,r,ix=>{const d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
  assert(best.sign()>0,"positive max basis");
  const anchors=basis.map(i=>P[i]),A=basis.map(i=>V[i]),M=Array.from({length:r},(_,j)=>basis.map(i=>W[i][j]));
  let cramer=0,reconstruct=0,distChecks=0,productChecks=0;
  for(let i=0;i<P.length;i++){
    const alpha=solve(M,W[i]);for(const a of alpha){assert(a.abs().cmp(1)<=0);cramer++}
    const coef=alpha.map((a,j)=>a.mul(er[i]).div(er[basis[j]])),diff=sub(V[i],A.reduce((a,b,j)=>add(a,scale(b,coef[j])),Array(14).fill(q(0))));
    assert(l1(diff).cmp(er[i].mul(gamma).mul(r+1))<=0,"weighted actual-anchor reconstruction");reconstruct++;
    for(let j=0;j<anchors.length;j++)for(let l=j+1;l<anchors.length;l++){
      let d=affDist2(P[i],[anchors[j],anchors[l]]),prod=norm2(sub(P[i],anchors[j])).mul(norm2(sub(P[i],anchors[l]))).div(4);
      assert(d.cmp(prod)>=0,"literal squared sphere chord-line inequality");distChecks++;
    }
    const ds=anchors.map(a=>norm2(sub(P[i],a))),prod=ds.reduce((s,x)=>s.mul(x),q(1));
    assert(prod.cmp(er[i].mul(gamma).mul(10000).pow(2))<=0,"exact product distance control");productChecks++;
  }
  const diam2=max(...anchors.flatMap((a,i)=>anchors.slice(i+1).map(b=>norm2(sub(a,b)))),q(0));
  let parts=[],seen=new Set();
  for(let j=0;j<r;j++)if(!seen.has(j)){
    let ar=[j];seen.add(j);
    for(let t=0;t<ar.length;t++)for(let l=0;l<r;l++)if(!seen.has(l)&&norm2(sub(anchors[ar[t]],anchors[l])).cmp(diam2.div(16))<0){seen.add(l);ar.push(l);}
    parts.push(ar);
  }
  if(r===4)assert(parts.length>=2,"nontrivial diameter clusters");
  let outsideChecks=0,localChecks=0,counts=parts.map(()=>0),means=parts.map(()=>q(0)),maxLocalDist=parts.map(()=>q(0));
  for(let i=0;i<P.length;i++){
    let nearest=0;for(let j=1;j<r;j++)if(norm2(sub(P[i],anchors[j])).cmp(norm2(sub(P[i],anchors[nearest])))<0)nearest=j;
    const h=parts.findIndex(a=>a.includes(nearest)),Aidx=parts[h],Bidx=Array.from({length:r},(_,j)=>j).filter(j=>!Aidx.includes(j));
    counts[h]++;means[h]=means[h].add(er[i]);
    const d=affDist2(P[i],Aidx.map(j=>anchors[j]));maxLocalDist[h]=max(maxLocalDist[h],d);
    for(const j of Bidx){assert(norm2(sub(P[i],anchors[j])).cmp(diam2.div(64))>=0,"exact outside separated nearest");outsideChecks++}
    if(r===4&&Aidx.length>=2){
      const b=affDist2(P[i],Bidx.map(j=>anchors[j]));
      assert(d.mul(b).cmp(er[i].mul(gamma).mul(10000).pow(2))<=0,"affine factor product");
      assert(b.cmp(Bidx.length===1?diam2.div(64):diam2.pow(2).div(16384))>=0,"outside factor lower bound");
      localChecks++;
    }
  }
  return {name,points:P.length,rank:r,gamma:gamma.str(),basis,anchorDiameterSquared:diam2.str(),volumeChecks,cramer,reconstruct,distChecks,productChecks,parts:parts.map((p,j)=>({anchors:p,labels:counts[j],meanWeight:means[j].div(counts[j]).str(),maxLocalDistanceSquared:maxLocalDist[j].str()})),meanWeight:Qsum(er).div(P.length).str(),outsideChecks,localChecks};
}
const e1=unit(0),e2=unit(1),e3=unit(2),e4=unit(3);
const banks=[
run("four separated anchors",[e1,e2,e3,e4],q(1,16),true),
run("tight triple and distant fourth",[e1,rot(e1,e2,q(1,64)),rot(e1,e3,q(1,64)),e4],q(1,1024),false),
run("two pairs",[e1,rot(e1,e2,q(1,32)),unit(0,-1),rot(unit(0,-1),e3,q(1,32))],q(1,1024),false),
run("four collapsed anchors",[e1,rot(e1,e2,p2(-18)),rot(e1,e3,p2(-18)),rot(e1,e4,p2(-18))],p2(-36),false),
run("rank three affine span",[e1,e2,e3],q(1,256),false)
];
console.log(JSON.stringify({banks,totals:{banks:banks.length,points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),cramer:banks.reduce((s,b)=>s+b.cramer,0),reconstruct:banks.reduce((s,b)=>s+b.reconstruct,0),distChecks:banks.reduce((s,b)=>s+b.distChecks,0),productChecks:banks.reduce((s,b)=>s+b.productChecks,0),outsideChecks:banks.reduce((s,b)=>s+b.outsideChecks,0),localChecks:banks.reduce((s,b)=>s+b.localChecks,0)}},null,2));
