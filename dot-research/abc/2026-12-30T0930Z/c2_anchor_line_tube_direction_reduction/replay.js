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

const cr=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const unit3=j=>Array.from({length:3},(_,i)=>q(i===j?1:0));
const largest=A=>A.reduce((m,x,i)=>x.abs().cmp(A[m].abs())>0?i:m,0);
const stereo=y=>{let L=norm2(y);return [...scale(y,q(2)),q(1).sub(L)].map(x=>x.div(q(1).add(L)))};
function plane(A){let v=sub(A[1],A[0]),u=sub(A[2],A[0]),n=cr(v,u);if(!norm2(n).sign()){if(!norm2(v).sign())v=u;if(!norm2(v).sign())n=unit3(2);else for(let j=0;j<3;j++){n=cr(v,unit3(j));if(norm2(n).sign())break}}
 const l=largest(n);n=scale(n,q(1).div(n[l]));let c=dot(n,A[0]);assert(A.every(a=>dot(n,a).eq(c)));return {n,c,l,k:[0,1,2].filter(j=>j!==l)}}

const EDGES=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],MATCH=[[0,5],[1,4],[2,3]];
const BANKS=[];
function goodBank(kind,D0){
 let D=p2(D0),h=D.pow(2),gamma=h.pow(2),small=p2(-10),Y;
 if(kind==='pair')Y=[[q(0),q(0),q(0)],[D.mul(small),q(0),q(0)],[D,q(0),q(0)],[D,D.mul(small).div(10),D.mul(small.pow(2))]];
 else Y=[[q(0),q(0),q(0)],[D.div(3),D.pow(2).div(2),q(0)],[D.mul(q(2,3)),D.pow(2).div(-3),D.pow(2).div(2)],[D,D.pow(2).div(5),D.pow(2).div(-4)]];
 for(let j=0;j<4;j++)Y.push(add(Y[j],[gamma.div(5),gamma.mul(j%2?1:-1).div(7),gamma.div(9)]));
 let P=Y.map(stereo),V=P.map(ev),E=V.slice(0,4),G=gram(E),pr=V.map(v=>solve(G,E.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,E.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(gamma))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,4,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(P.every(x=>norm2(x).eq(1))&&Qsum(er).div(P.length).cmp(4)<=0);
 let M=Array.from({length:4},(_,j)=>basis.map(i=>W[i][j])),A=basis.map(i=>V[i]),cramer=0,recon=0;
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(gamma).mul(5))<=0);recon++}
 let anc=basis.map(i=>P[i]),dirs=anc.slice(1).map(a=>sub(a,anc[0])),n=Array.from({length:4},(_,j)=>det(dirs.map(d=>d.filter((_,k)=>k!==j))).mul(j%2?-1:1));assert(norm2(n).sign()&&dirs.every(d=>dot(d,n).eq(0)));let N2=norm2(n);
 function project(v,W){if(!W.length)return v;let C=solve(gram(W),W.map(w=>dot(w,v)));return sub(v,W.reduce((a,w,j)=>add(a,scale(w,C[j])),Array(4).fill(q(0))))}
 const LN=EDGES.map(([a,b])=>({a:anc[a],d:sub(anc[b],anc[a])}));for(const a of LN)a.d2=norm2(a.d);
 let tube=[],slab=0,products=0,tubeCovers=0,pointLayer=[],z2s=[];
 for(let i=0;i<P.length;i++){let x=P[i],zz=dot(sub(x,anc[0]),n),z2=zz.pow(2).div(N2);assert(z2.cmp(er[i].mul(gamma).mul(100).pow(2))<=0);z2s.push(z2);slab++;let row=LN.map(L=>{let v=sub(x,L.a),t=dot(v,L.d).div(L.d2),base=add(L.a,scale(L.d,t)),r=sub(x,base),d2=norm2(r);return {t,base,d2,near:d2.cmp(er[i].mul(gamma).mul(100))<=0}});
  for(let [a,b]of MATCH){assert(row[a].d2.mul(row[b].d2).cmp(er[i].mul(gamma).mul(100).pow(2))<=0);products++;assert(row[a].near||row[b].near);tubeCovers++}
  let E0=q(1);while(E0.cmp(er[i])<0)E0=E0.mul(2);pointLayer.push(E0);tube.push(row);
 }
 let raw=[[1,0,0,0],[2,1,1,0],[2,-1,1,0],[1,1,-1,1],[1,2,3,1],[0,1,0,0],[0,0,1,0],[1,0,1,2]].map(v=>project(v.map(x=>q(x)),[n]));
 // Actual face-normal directions within H are negative controls for the good graph premise.
 for(let i=0;i<4;i++){let face=anc.filter((_,j)=>j!==i),ww=[n,sub(face[1],face[0]),sub(face[2],face[0])];for(let j=0;j<4;j++){let v=project(unit(j),ww);if(norm2(v).sign()){raw.push(v);break}}}
 const k0=q(1,32),eta=k0.div(20),degenerate=[],nondeg=[];
 for(let a of MATCH[0])for(let b of MATCH[1])for(let c of MATCH[2]){let T=[a,b,c],isDeg=true;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let A=LN[T[i]],B=LN[T[j]],sin2=q(1).sub(dot(A.d,B.d).pow(2).div(A.d2.mul(B.d2)));if(sin2.cmp(eta.pow(2))>=0)isDeg=false}(isDeg?degenerate:nondeg).push(T)}
 let axes=[];if(degenerate.length){axes.push(degenerate[0][0]);let other=degenerate.find(T=>T.every(j=>!degenerate[0].includes(j)));if(other)axes.push(other[0])}
 let axisCover=0,intersectionDiam=0,smallAxisShears=0,smallAxisMargins=0,smallAxisTests=0;
 for(let T of nondeg)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(pointLayer[i].eq(pointLayer[j])&&T.every(k=>tube[i][k].near&&tube[j][k].near)){assert(norm2(sub(P[i],P[j])).cmp(pointLayer[i].mul(gamma).mul(10000).div(eta.pow(2)))<=0);intersectionDiam++}
 let queryDirs=0,goodDirs=0,badDirs=0,queries=0,goodQueries=0,badQueries=0,edgeMasks={},coverage=0,marginChecks=0,scoreIdentity=0,definiteSigns=0,uncertainPairs=0,intermediateDirs=0;
 let kappa=q(1,32),theta0=p2(Math.floor(D0/2));
 for(let z of raw){if(!norm2(z).sign())continue;z=scale(z,theta0.div(l1(z)));let u=add(scale(n,q(1,2).div(l1(n))),z),theta2=norm2(z),t1=l1(z);assert(norm2(u).cmp(1)<=0&&dot(z,n).eq(0)&&theta2.cmp(h.pow(2))>=0);queryDirs++;if(theta2.cmp(D.pow(2).mul(4))>0)intermediateDirs++;
  if(axes.every(j=>dot(z,LN[j].d).pow(2).cmp(k0.pow(2).mul(theta2).mul(LN[j].d2))>=0)){for(let T of degenerate)for(let j of T){assert(dot(z,LN[j].d).pow(2).cmp(k0.div(2).pow(2).mul(theta2).mul(LN[j].d2))>=0);axisCover++}}
  let good=LN.map(L=>dot(z,L.d).pow(2).cmp(kappa.pow(2).mul(theta2).mul(L.d2))>=0),badGraphOK=MATCH.some(([a,b])=>good[a]&&good[b]);
  // Every choice of one edge from each matching is a star or triangle.
  let okay=true,stars=0,triangles=0;for(let a of MATCH[0])for(let b of MATCH[1])for(let c of MATCH[2]){let edges=[a,b,c],degrees=Array(4).fill(0);for(let k of edges)for(let j of EDGES[k])degrees[j]++;if(degrees.includes(3))stars++;else{assert(degrees.filter(d=>d===2).length===3);triangles++}if(edges.every(j=>!good[j]))okay=false}
  assert(stars===4&&triangles===4&&okay===badGraphOK);if(okay)goodDirs++;else badDirs++;
  let mask=good.map(x=>x?1:0).join('');edgeMasks[mask]=(edgeMasks[mask]||0)+1;
  const sc=P.map(x=>dot(x,u)),srt=sc.slice().sort((a,b)=>a.cmp(b));
  for(let k=1;k<P.length;k++){if(srt[k].sub(srt[k-1]).cmp(gamma.mul(2))<0)continue;let off=srt[k].add(srt[k-1]).div(-2);queries++;if(okay)goodQueries++;else badQueries++;
   let uncertain=LN.map(()=>new Map());for(let i=0;i<P.length;i++){let F=sc[i].add(off);assert(F.abs().cmp(gamma)>=0);marginChecks++;if(okay){assert(good.some((g,j)=>g&&tube[i][j].near));coverage++}
    for(let j=0;j<LN.length;j++){if(!good[j]||!tube[i][j].near)continue;let info=tube[i][j],E0=pointLayer[i],center=dot(u,info.base).add(off),err=dot(u,sub(P[i],info.base));assert(center.add(err).eq(F));scoreIdentity++;
      // True z is the shared global residual, so even tiny tangential query coefficients still yield this bound.
      let U=t1.mul(E0).mul(h).mul(200);assert(err.abs().cmp(U)<=0,'uncertain window error');if(center.abs().cmp(U)>0){assert(center.sign()===F.sign());definiteSigns++}else{let key=E0.str();let ar=uncertain[j].get(key)||[];ar.push(i);uncertain[j].set(key,ar)}
    }}
   for(let j=0;j<LN.length;j++)for(let [e0,arr]of uncertain[j]){let E0=pointLayer[arr[0]];for(let a=0;a<arr.length;a++)for(let b=a+1;b<arr.length;b++){let tdiff=tube[arr[a]][j].t.sub(tube[arr[b]][j].t);assert(tdiff.pow(2).mul(LN[j].d2).cmp(E0.mul(h).mul(25600).pow(2))<=0);uncertainPairs++}}
  }
 }
 // Very weak axial components: retain 3 exact orthogonal affine coordinates and shear the fourth.
 let d0=scale(LN[0].d,q(1).div(LN[0].d[largest(LN[0].d)])),frame=[d0];for(let j=0;j<4&&frame.length<4;j++){let v=project(unit(j),frame);if(norm2(v).sign())frame.push(scale(v,q(1).div(v[largest(v)])))}
 const xx=P.map(x=>frame.map(v=>dot(sub(x,anc[0]),v).div(norm2(v))));
 for(let a of [-1,0,1,2]){let u=add(scale(frame[1],q(1,8)),scale(frame[0],gamma.div(D).mul(q(a,16)))),co=frame.map(v=>dot(u,v));assert(norm2(u).cmp(1)<=0&&co[0].abs().cmp(gamma.div(D))<=0&&co[1].abs().cmp(q(1,8))>=0);
 let sc=xx.map(x=>dot(co,x)),sr=sc.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(sr[k].sub(sr[k-1]).cmp(gamma.mul(2))>=0){let off=sr[k].add(sr[k-1]).div(-2);smallAxisTests++;
  for(let i=0;i<P.length;i++){let F=dot(u,sub(P[i],anc[0])).add(off);assert(F.eq(sc[i].add(off))&&F.abs().cmp(gamma)>=0);smallAxisMargins++;let E0=pointLayer[i],step=gamma.div(D.mul(E0).mul(128)),r=co[0].div(co[1]),r0=q(r.div(step).floor()).mul(step),y=xx[i].slice(1);y[0]=y[0].add(r0.mul(xx[i][0]));let mapped=dot(co.slice(1),y).add(off);assert(mapped.sign()===F.sign()&&mapped.sub(F).abs().cmp(gamma.div(4))<=0);smallAxisShears++}}
 }
 return {kind,points:P.length,axes,degenerate:degenerate.length,nondegenerate:nondeg.length,axisCover,intersectionDiam,smallAxisTests,smallAxisMargins,smallAxisShears,basis,volumeChecks,cramer,recon,slab,products,tubeCovers,queryDirs,goodDirs,badDirs,intermediateDirs,queries,goodQueries,badQueries,coverage,marginChecks,scoreIdentity,definiteSigns,uncertainPairs,edgeMasks};
}
const banks=[goodBank('pair',-8),goodBank('rough',-12)];
console.log(JSON.stringify({banks,totals:Object.fromEntries(['points','axisCover','intersectionDiam','smallAxisTests','smallAxisMargins','smallAxisShears','volumeChecks','cramer','recon','slab','products','tubeCovers','queryDirs','goodDirs','badDirs','intermediateDirs','queries','goodQueries','badQueries','coverage','marginChecks','scoreIdentity','definiteSigns','uncertainPairs'].map(k=>[k,banks.reduce((s,b)=>s+b[k],0)]))},null,2));