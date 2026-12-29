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
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(x.length).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}
function run(name,original,gamma,outlier,customP){
  let P=[];
  if(customP)P=customP.slice();else for(const a of original){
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
  
  let coalescingChecks=0,tripleClusterChecks=0,altitudeChecks=0,triangleProductChecks=0,ordinaryPairLineLowerChecks=0,minAlt2=null,minAreaNorm=null;
  if(r===4){
    const H=anchors.slice(1).map(a=>sub(a,anchors[0])),HG=gram(H);
    const alt2=anchors.map((a,j)=>affDist2(a,anchors.filter((_,k)=>j!==k)));
    minAlt2=min(...alt2);
    let areaNorms=[];
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
      const u=sub(anchors[j],anchors[i]),v=sub(anchors[k],anchors[i]);
      areaNorms.push(norm2(u).mul(norm2(v)).sub(dot(u,v).pow(2)).div(4).div(diam2.pow(2)));
    }
    minAreaNorm=min(...areaNorms);
    const matchings=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
    for(let i=0;i<P.length;i++){
      const x=P[i],co=solve(HG,H.map(h=>dot(h,sub(x,anchors[0])))),la=[q(1).sub(Qsum(co)),...co];
      assert(Qsum(la).eq(1));
      let j=0;for(let z=1;z<4;z++)if(la[z].abs().cmp(la[j].abs())>0)j=z;
      assert(la[j].abs().cmp(q(1,4))>=0);
      for(let j=0;j<4;j++){
        const lhs=la[j].pow(2).mul(alt2[j]).mul(norm2(sub(x,anchors[j])));
        assert(lhs.cmp(er[i].mul(gamma).mul(10000).pow(2))<=0,"literal barycentric product-times-distance");
        altitudeChecks++;
      }
      const products=matchings.map(m=>affDist2(x,m[0].map(j=>anchors[j])).mul(affDist2(x,m[1].map(j=>anchors[j]))));
      assert(products.every(z=>z.cmp(er[i].mul(gamma).mul(10000).pow(2))<=0),"literal pair-line residual products");
      triangleProductChecks+=3;
      
      
      if(name.includes("triple cluster")){
        const HH=anchors.slice(1).map(a=>sub(a,anchors[0])),GG=gram(HH);
        const cc=solve(GG,HH.map(a=>dot(a,sub(x,anchors[0]))));
        const xp=add(anchors[0],HH.reduce((S,a,j)=>add(S,scale(a,cc[j])),Array(4).fill(q(0))));
        const U=[sub(anchors[1],anchors[0]),sub(anchors[2],anchors[0])], cB=solve(gram(U),U.map(a=>dot(a,sub(anchors[3],anchors[0])))),B0=add(anchors[0],U.reduce((S,a,j)=>add(S,scale(a,cB[j])),Array(4).fill(q(0))));
        const n=sub(anchors[3],B0),H2=norm2(n);
        assert(H2.cmp(diam2.div(100))>=0,"actual fourth transverse to cluster plane");
        // L(x)=n dot (x-A0)/|n| and H=|n|, so F=L(L-H)
        // has the exact rational value (n dot ...)(n dot ...-H²)/H².
        const v=dot(n,sub(xp,anchors[0])),F=v.mul(v.sub(H2)).div(H2).abs();
        assert(F.cmp(er[i].mul(gamma).mul(10000))<=0,"triple exact extra factor residual");
        const PPP=max(F.pow(2),...matchings.map(m=>affDist2(xp,m[0].map(j=>anchors[j])).mul(affDist2(xp,m[1].map(j=>anchors[j])))));
        const near=min(...anchors.map(a=>norm2(sub(xp,a))));
        assert(near.pow(2).cmp(PPP.mul(100000000))<=0||near.mul(diam2).cmp(PPP.mul(10000))<=0,"actual triple cluster estimate");
        tripleClusterChecks++;
      }
      if(name.includes("coalescing")||name.includes("double pair")){
        const near=min(...anchors.map(a=>norm2(sub(x,a)))),P2=max(...products);
        assert(near.pow(2).cmp(P2.mul(100000000))<=0||near.mul(diam2).cmp(P2.mul(10000))<=0,"actual coalescing pair estimate");
        coalescingChecks++;
      }
      if(minAreaNorm.cmp(q(1,10000))>=0){
        const nearest=min(...anchors.map(a=>norm2(sub(x,a))));
        assert(max(...products).cmp(diam2.mul(nearest).div(1000000))>=0,"noncollinear triangle normalized lower");
        ordinaryPairLineLowerChecks++;
      }
    }
  }
  return {name,points:P.length,tripleClusterChecks,coalescingChecks,altitudeChecks,triangleProductChecks,ordinaryPairLineLowerChecks,minAlt2:minAlt2?.str()||null,minAreaNorm:minAreaNorm?.str()||null,rank:r,gamma:gamma.str(),basis,anchorDiameterSquared:diam2.str(),volumeChecks,cramer,reconstruct,distChecks,productChecks,parts:parts.map((p,j)=>({anchors:p,labels:counts[j],meanWeight:means[j].div(counts[j]).str(),maxLocalDistanceSquared:maxLocalDist[j].str()})),meanWeight:Qsum(er).div(P.length).str(),outsideChecks,localChecks};
}



function st(t){
  const L=norm2(t),den=q(1).add(L);
  return [...t.map(x=>x.mul(2).div(den)),q(1).sub(L).div(den)];
}
function bank(name,t,g){
  const original=t.map(st),P=[];
  for(const a of t){P.push(st(a));P.push(st([a[0].add(g.div(16)),a[1],a[2]]));P.push(st([a[0].sub(g.div(16)),a[1],a[2]]))}
  const r=run(name,original,g,false,P);
  return {name,points:r.points,basis:r.basis,D:r.anchorDiameterSquared,gamma:r.gamma,volumeChecks:r.volumeChecks,cramer:r.cramer,reconstruct:r.reconstruct,triangleProductChecks:r.triangleProductChecks,coalescingChecks:r.coalescingChecks,tripleClusterChecks:r.tripleClusterChecks};
}
const s=p2(-8),h=p2(-45),g=p2(-70),banks=[
 bank("double pair transverse",[[q(0),q(0),q(0)],[q(0),h,q(0)],[s,q(0),q(0)],[s,q(0),h]],g),
 bank("triple cluster and transverse fourth",[[q(0),q(0),q(0)],[q(0),h,q(0)],[q(0),q(0),h],[s,q(0),q(0)]],g)
];
function geom(){
  const M=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]],rows=[];
  for(const e of [-20,-100,-300])for(const triple of [false,true]){
    const h=p2(e);
    let A=triple?[[q(0),q(0),q(0)],[q(0),h,q(0)],[q(0),q(0),h],[q(1),q(0),q(0)]]:[[q(0),q(0),q(0)],[q(0),h,q(0)],[q(1),q(0),q(0)],[q(1),q(0),h]];
    const D2=max(...A.flatMap((a,i)=>A.slice(i+1).map(b=>norm2(sub(a,b)))));
    const P=[];
    for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++)P.push([q(i,2),q(j,2),q(k,2)]);
    for(const a of A)for(const z of [p2(-10),p2(-70),p2(-200),p2(-400)])for(let d=0;d<3;d++){
      let x=a.slice();x[d]=x[d].add(z);P.push(x)
    }
    for(const z of [h.div(2),h,h.mul(2),h.neg()])P.push([q(0),z,z]);
    for(const ee of [20,100,180])P.push([p2(ee),p2(ee).div(2),p2(ee).div(5)]);
    let factorChecks=0;
    for(const x of P){
      let near=min(...A.map(a=>norm2(sub(x,a)))),P2=max(...M.map(m=>affDist2(x,m[0].map(j=>A[j])).mul(affDist2(x,m[1].map(j=>A[j])))));
      if(triple){let f=x[0].mul(x[0].sub(1));P2=max(P2,f.pow(2));factorChecks++;}
      assert(near.pow(2).cmp(P2.mul(100000000))<=0||near.mul(D2).cmp(P2.mul(10000))<=0,"literal two cluster geometric bound");
    }
    rows.push({triple,clusterExponent:e,points:P.length,pairedProducts:3*P.length,factorChecks});
  }
  return rows;
}
console.log(JSON.stringify({banks,geom:geom()},null,2));
