// Floating independent nonlinear decoder control; proof and main verifier exact.
let seed=0x5bd123f8;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a)),sc=(a,t)=>a.map(x=>t*x),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),unit=a=>sc(a,1/norm(a)),
 I=d=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1:0)),T=M=>M[0].map((_,j)=>M.map(r=>r[j])),mv=(M,v)=>M.map(r=>dot(r,v)),mm=(M,N)=>{const P=T(N);return M.map(r=>P.map(s=>dot(r,s)))},zero=(n,m)=>Array.from({length:n},()=>Array(m).fill(0)),outer=(a,b)=>a.map(x=>sc(b,x)),ms=(M,N)=>M.map((r,i)=>sub(r,N[i])),ma=(M,N)=>M.map((r,i)=>add(r,N[i])),ws=(M,t)=>M.map(r=>sc(r,t)),ref=n=>ms(I(n.length),ws(outer(n,n),2));
function inv(M){let n=M.length,D=M.map((r,i)=>r.concat(I(n)[i]));for(let j=0;j<n;j++){let p=j;for(let i=j+1;i<n;i++)if(Math.abs(D[i][j])>Math.abs(D[p][j]))p=i;if(Math.abs(D[p][j])<1e-14)throw Error('singular');[D[j],D[p]]=[D[p],D[j]];D[j]=sc(D[j],1/D[j][j]);for(let i=0;i<n;i++)if(i!==j)D[i]=sub(D[i],sc(D[j],D[i][j]))}return D.map(r=>r.slice(n))}
function basis(p){const a=sub(I(p.length)[0],p);const H=norm(a)<1e-12?I(p.length):ref(unit(a));return H.map(r=>r.slice(1))}
function cov(p,n){const a=dot(p,n),c=sub(p,sc(n,a)),P=outer(n,n),q=mv(ref(n),p);
 const S=ws(ma(ma(ws(P,dot(c,c)),ws(ms(I(p.length),P),a*a)),ws(ma(outer(n,c),outer(c,n)),a)),4);
 return ma(S,outer(q,q)) // radial weight; tangent covariance exact, radial coefficient 1
}
function build(q,edges,R,W){
 const n=q.length,d=q[0].length,D=d-1,V=q.map(basis),dim=(n-1)*D,normal=zero(dim,dim),rhs=Array(dim).fill(0);let loss=0;
 for(let k=0;k<edges.length;k++){const [i,j]=edges[k],r=sub(q[j],mv(R[k],q[i])),Bi=zero(d,dim);
  if(i!==0){let X=mm(R[k],V[i]);for(let a=0;a<d;a++)for(let b=0;b<D;b++)Bi[a][(i-1)*D+b]=-X[a][b]}
  if(j!==0)for(let a=0;a<d;a++)for(let b=0;b<D;b++)Bi[a][(j-1)*D+b]=V[j][a][b];
  const Btw=mm(T(Bi),W[k]),G=mm(Btw,Bi),b=mv(Btw,r);
  for(let a=0;a<dim;a++){rhs[a]+=b[a];for(let z=0;z<dim;z++)normal[a][z]+=G[a][z]}
  loss+=dot(r,mv(W[k],r));
 }
 return{V,normal,rhs,loss};
}
function tree(anchor,edges,R,n){const q=Array(n).fill(null);q[0]=anchor;
 // first n-1 edges are chain 0->1->...
 for(let k=0;k<n-1;k++){const [i,j]=edges[k];q[j]=mv(R[k],q[i])}
 return q;
}
let banks=[];
for(let bank=0;bank<12;bank++){
 const d=3+bank%2,n=5+bank%3,p=[];
 while(p.length<n){const u=unit(Array.from({length:d},()=>2*rng()-1));if(p.every(v=>norm(sub(v,u))>.4))p.push(u)}
 const edges=Array.from({length:n-1},(_,i)=>[i,i+1]);edges.push([0,n-1],[1,n-1],[0,n-2]);const N=edges.map(([i,j])=>unit(sub(p[i],p[j]))),R=N.map(ref),Z=N.map(n=>{let r=Array.from({length:d},()=>2*rng()-1);return sub(r,sc(n,dot(r,n)))});
 // linear r' prediction from true tangent system; fixed W at t=0.
 const W0=edges.map(([i,j],k)=>inv(cov(p[i],N[k]))),D=d-1,dim=(n-1)*D,V=p.map(basis);
 const S=build(p,edges,R,W0),rhs=Array(dim).fill(0);
 for(let k=0;k<edges.length;k++){const [i,j]=edges[k],n0=N[k],z=Z[k],rp=sc(add(sc(n0,dot(z,p[i])),sc(z,dot(n0,p[i]))),2),B=zero(d,dim);
  if(i!==0){const X=mm(R[k],V[i]);for(let a=0;a<d;a++)for(let b=0;b<D;b++)B[a][(i-1)*D+b]=-X[a][b]}
  if(j!==0)for(let a=0;a<d;a++)for(let b=0;b<D;b++)B[a][(j-1)*D+b]=V[j][a][b];
  const b=mv(mm(T(B),W0[k]),rp);for(let a=0;a<dim;a++)rhs[a]+=b[a];
 }
 const pred=sc(mv(inv(S.normal),rhs),-1),pv=p.map((u,i)=>i===0?Array(d).fill(0):mv(V[i],pred.slice((i-1)*D,i*D)));
 let controls=[];
 for(const t of [.01,.005,.001,.0005,.0001]){
  const M=N.map((n,k)=>unit(add(n,sc(Z[k],t)))),Rh=M.map(ref),initial=tree(p[0],edges,Rh,n),W=edges.map(([i,j],k)=>inv(cov(initial[i],M[k])));let q=initial;
  for(let it=0;it<40;it++){
   const {V,normal,rhs,loss}=build(q,edges,Rh,W);if(norm(rhs)<1e-13)break;
   const x=sc(mv(inv(normal),rhs),-1);if(norm(x)<1e-13)break;let next,step=1,ok=false;
   for(let b=0;b<25;b++){next=q.map((u,i)=>i===0?u:unit(add(u,sc(mv(V[i],x.slice((i-1)*D,i*D)),step))));if(build(next,edges,Rh,W).loss<=loss+1e-16){ok=true;break}step*=.5}
   if(!ok)break;q=next
  }
  const err=Math.sqrt(q.reduce((s,u,i)=>s+dot(sub(sub(u,p[i]),sc(pv[i],t)),sub(sub(u,p[i]),sc(pv[i],t))),0));
  const initLoss=build(initial,edges,Rh,W).loss,finalLoss=build(q,edges,Rh,W).loss;
  if(finalLoss>initLoss+1e-10)throw Error('not reduced');
  controls.push({t,err,errOverT2:err/(t*t),initLoss,finalLoss})
 }
 if(controls.at(-1).err/controls[2].err>.04)throw Error('not quadratic convergence');
 banks.push({d,n,controls})
}
console.log(JSON.stringify({banks,status:'MATCH',solves:banks.length*5,maxFineNormalizedError:Math.max(...banks.map(b=>b.controls.at(-1).errOverT2))},null,2));
