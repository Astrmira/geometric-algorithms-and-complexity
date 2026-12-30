
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,eq=(a,b)=>sg(su(a,b))===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const zero=n=>Array.from({length:n},()=>q(0)),dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),q(0)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),sc=(a,t)=>a.map(x=>mu(x,t)),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(b=>b[j])))),mv=(A,x)=>A.map(r=>dot(r,x)),same=(a,b)=>a.every((x,i)=>eq(x,b[i])),matSame=(a,b)=>a.every((r,i)=>same(r,b[i]));
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=j;while(k<n&&!sg(M[k][j]))k++;if(k===n)throw Error('singular');[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];M[j]=M[j].map(x=>di(x,p));for(let i=0;i<n;i++)if(i!==j&&sg(M[i][j])){let f=M[i][j];M[i]=M[i].map((x,l)=>su(x,mu(f,M[j][l])));}}return M.map(r=>r[n]);}
function psdRank(A){let M=A.map(r=>r.slice()),rank=0;
 while(M.length){if(M.some((r,i)=>sg(r[i])<0))return{psd:false,rank};let j=M.findIndex((r,i)=>sg(r[i])>0);if(j<0){if(M.some(r=>r.some(sg)))return{psd:false,rank};return{psd:true,rank}}
 [M[0],M[j]]=[M[j],M[0]];for(let r of M)[r[0],r[j]]=[r[j],r[0]];let p=M[0][0];M=M.slice(1).map((r,i)=>r.slice(1).map((x,k)=>su(x,di(mu(r[0],M[0][k+1]),p))));rank++;}
 return{psd:true,rank};}
function monomials(n,k){let a=[[]];for(let i=0;i<n;i++){let old=a.slice();for(let x of old)if(x.length<k)a.push([...x,i]);}return a.sort((a,b)=>a.length-b.length||a.join(',').localeCompare(b.join(',')))}

const tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),mi=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(Number(i===j)))),mz=(m,n)=>Array.from({length:m},()=>zero(n)),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),mzero=A=>A.every(r=>!r.some(sg)),solvem=(A,B)=>tr(tr(B).map(b=>solve(A,b))),cat=(A,B)=>A.map((r,i)=>[...r,...B[i]]);
function rank(A){let M=A.map(r=>r.slice()),r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!sg(M[i][j]))i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let p=M[r][j];M[r]=M[r].map(x=>di(x,p));for(let k=r+1;k<M.length;k++)if(sg(M[k][j])){let f=M[k][j];M[k]=M[k].map((x,l)=>su(x,mu(f,M[r][l])));}r++;if(r===M.length)break;}return r}


function lin(N, equations){
 let piv=new Map();
 for(let [a,b] of equations){
  let row=new Map();for(let [j,x] of a)if(sg(x))row.set(j,ad(row.get(j)||q(0),x));for(let [j,x] of [...row])if(!sg(x))row.delete(j);
  for(let j of [...piv.keys()].sort((a,b)=>a-b)){let f=row.get(j);if(!f||!sg(f))continue;let [p,c]=piv.get(j);for(let [l,v] of p){let w=su(row.get(l)||q(0),mu(f,v));if(sg(w))row.set(l,w);else row.delete(l)}b=su(b,mu(f,c));}
  if(!row.size){if(sg(b))return {consistent:false,rank:piv.size};continue}
  let j=Math.min(...row.keys()),f=row.get(j);for(let [l,v] of row)row.set(l,di(v,f));piv.set(j,[row,di(b,f)]);
 }
 let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.has(i));
 function back(freeIndex){let x=zero(N);if(freeIndex!=null)x[freeIndex]=q(1);for(let j of [...piv.keys()].sort((a,b)=>b-a)){let [r,b]=piv.get(j);let rhs=freeIndex==null?b:q(0);for(let [i,v] of r)if(i!==j)rhs=su(rhs,mu(v,x[i]));x[j]=rhs;}return x}
 return {consistent:true,rank:piv.size,part:back(null),kernel:free.map(back),free};
}

const pcnt=x=>{let c=0;while(x){c+=x&1;x>>>=1}return c},masks=(n,t)=>Array.from({length:1<<n},(_,x)=>x).filter(x=>pcnt(x)<=t).sort((a,b)=>pcnt(a)-pcnt(b)||a-b),pz=n=>zero(1<<n),mon=(n,m)=>pz(n).map((_,j)=>q(Number(j===m))),muli=(p,i)=>{let a=zero(p.length);for(let j=0;j<p.length;j++)if(sg(p[j]))a[j|1<<i]=ad(a[j|1<<i],p[j]);return a},evalp=(p,a)=>p.reduce((s,x,j)=>((j&a)===j?ad(s,x):s),q(0));

function source(m,qv,query=null){
 let d=3*m,rows=[],missing=(i,j)=> Math.floor(i/3)===Math.floor(j/3);
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(!missing(i,j))rows.push([i,j]);
 let R=rows.length,n=R+d,A=rows.map(([i,j],k)=>[[[k,q(1)],[R+i,q(1)],[R+j,q(1)]],q(1)]);
 if(query)A.push([query.coeff.map((v,j)=>[R+j,q(v)]),q(query.b)]);
 let affine=lin(n,A);if(!affine.consistent)return{name:'affine inconsistent',n,R};
 let F=affine.free.length,C=1<<F,N=affine.kernel.length?tr(affine.kernel):Array.from({length:n},()=>[]),polyX=affine.part.map((a,i)=>{let p=mon(F,0).map(x=>mu(a,x));for(let j=0;j<F;j++)p[1<<j]=N[i][j];return p}),gens=[];
 function pp(a,b){let p=zero(C);for(let i=0;i<C;i++)if(sg(a[i]))for(let j=0;j<C;j++)if(sg(b[j]))p[i|j]=ad(p[i|j],mu(a[i],b[j]));return p}
 for(let p of polyX){let g=vs(pp(p,p),p);if(g.some(sg))gens.push(g)}
 // Initial degree2 reduction on TRUE free Boolean parameters (diagonal squares already folded).
 let pair=masks(F,2).filter(x=>pcnt(x)===2),W2=pair.length,base=[mon(F,0),...Array.from({length:F},(_,j)=>mon(F,1<<j))],D1=base.length,eq0=gens.map(g=>[pair.map((mask,j)=>[j,g[mask]]),[ng(g[0]),...Array.from({length:F},(_,j)=>ng(g[1<<j]))]]);
 function elim(N,eqs,D){
  let piv=new Map();
  for(let [co,b] of eqs){
   let row=new Map();for(let [j,x] of co)if(sg(x))row.set(j,ad(row.get(j)||q(0),x));for(let [j,x] of [...row])if(!sg(x))row.delete(j);
   for(let j of [...piv.keys()].sort((a,b)=>a-b)){let f=row.get(j);if(!f||!sg(f))continue;let [p,c]=piv.get(j);for(let [l,v] of p){let z=su(row.get(l)||q(0),mu(f,v));if(sg(z))row.set(l,z);else row.delete(l)}b=vs(b,sc(c,f))}
   if(!row.size)continue;
   let j=Math.min(...row.keys()),f=row.get(j);for(let [l,v] of row)row.set(l,di(v,f));piv.set(j,[row,sc(b,di(q(1),f))]);
  }
  let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.has(i)),F0=free.length,out=Array(N),DD=D+F0;
  free.forEach((j,l)=>{out[j]=zero(DD);out[j][D+l]=q(1)});
  for(let j of [...piv.keys()].sort((a,b)=>b-a)){let [p,c]=piv.get(j),v=[...c,...zero(F0)];for(let [l,b] of p)if(l!==j)v=vs(v,sc(out[l],b));out[j]=v}
  return {free,out};
 }
 let pre=elim(W2,eq0,D1),r=pre.free.length,polys=[...base,...pre.free.map(j=>mon(F,pair[j]))],D2=polys.length;
 let X=Array.from({length:F},(_,i)=>Array.from({length:D1},(_,j)=>{
  if(j===0||j===i+1){let v=zero(D2);v[i+1]=q(1);return v}
  return pre.out[pair.indexOf((1<<i)|(1<<(j-1)))];
 })),newStart=D1,prevStart=1,layerCounts=[];
 while(true){
  let D=polys.length,W=D-newStart,N=F*W;
  if(!W){layerCounts.push(0);break}
  let eqs=[];
  function expand(i,v){let rhs=zero(D),co=[];for(let j=0;j<D;j++)if(sg(v[j])){if(j<newStart)rhs=va(rhs,sc(X[i][j],v[j]));else co.push([i*W+j-newStart,v[j]])}return {rhs,co}}
  for(let a=prevStart;a<newStart;a++){
   for(let i=0;i<F;i++){let U=expand(i,X[i][a]);eqs.push([U.co,vs(X[i][a],U.rhs)])}
   for(let i=0;i<F;i++)for(let j=i+1;j<F;j++){let U=expand(i,X[j][a]),V=expand(j,X[i][a]);eqs.push([[...U.co,...V.co.map(([l,x])=>[l,ng(x)])],vs(V.rhs,U.rhs)])}
  }
  let {free,out}=elim(N,eqs,D),F0=free.length;
  layerCounts.push(F0);
  free.forEach(j=>polys.push(muli(polys[newStart+j%W],Math.floor(j/W))));
  for(let i=0;i<F;i++){X[i]=X[i].map(v=>[...v,...zero(F0)]);for(let a=0;a<W;a++)X[i].push(out[i*W+a])}
  if(!F0)break;prevStart=newStart;newStart=D;if(layerCounts.length>F)throw Error('no termination');
 }
 let D=polys.length,mat=X.map(tr),unit=zero(D);unit[0]=q(1),monOp=[unit];
 // sparse actual polynomial evaluations (small fixed replay)
 let needed=new Set([0]);for(let p of [...gens,...polys])for(let a=0;a<C;a++)if(sg(p[a]))needed.add(a);
 function getMon(a){if(monOp[a])return monOp[a];let j=31-Math.clz32(a&(-a));return monOp[a]=mv(mat[j],getMon(a^(1<<j)))}
 function polyOp(p){let v=zero(D);for(let a=0;a<C;a++)if(sg(p[a]))v=va(v,sc(getMon(a),p[a]));return v}
 let defects=[];
 for(let i=0;i<F;i++){defects.push(...tr(ms(mm(mat[i],mat[i]),mat[i])));for(let j=i+1;j<F;j++)defects.push(...tr(ms(mm(mat[i],mat[j]),mm(mat[j],mat[i]))))}
 for(let g of gens)defects.push(polyOp(g));
 for(let a=0;a<D;a++){let v=zero(D);v[a]=q(1);defects.push(vs(v,polyOp(polys[a])))}
 let piv=new Map(),queue=[];
 function reduce(v){v=v.slice();for(let j of [...piv.keys()].sort((a,b)=>a-b))if(sg(v[j]))v=vs(v,sc(piv.get(j),v[j]));return v}
 function addV(v){let z=reduce(v),j=z.findIndex(sg);if(j<0)return false;piv.set(j,sc(z,di(q(1),z[j])));queue.push(v);return true}
 for(let v of defects)addV(v);for(let a=0;a<queue.length;a++)for(let i=0;i<F;i++)addV(mv(mat[i],queue[a]));
 let free=Array.from({length:D},(_,i)=>i).filter(i=>!piv.has(i)),project=v=>{let z=reduce(v);return free.map(j=>z[j])},start=project(unit),S=[];
 if(start.some(sg)){
  let Q=mat.map(A=>tr(free.map(j=>project(A.map(row=>row[j]))))),states=[{v:start,bits:0}];
  for(let i=0;i<F;i++){let next=[];for(let st of states){let v1=mv(Q[i],st.v),v0=vs(st.v,v1);if(v0.some(sg))next.push({v:v0,bits:st.bits});if(v1.some(sg))next.push({v:v1,bits:st.bits|1<<i})}states=next;if(states.length>free.length)throw Error('too many words')}
  S=states.map(st=>st.bits).sort((a,b)=>a-b)
 }
 let truth=Array.from({length:C},(_,a)=>a).filter(a=>gens.every(p=>!sg(evalp(p,a))));
 if(S.length!==truth.length||S.some((a,j)=>a!==truth[j]))throw Error('source support mismatch');
 let checked=0;for(let a of S){let x=polyX.map(p=>evalp(p,a));if(x.some(v=>!eq(v,q(0))&&!eq(v,q(1))))throw Error('nonBoolean');for(let [row,b] of A){let z=row.reduce((s,[i,w])=>ad(s,mu(w,x[i])),q(0));if(!eq(z,b))throw Error('bad source affine');checked++}}
 return{name:'m disjoint triangles',m,n,R,query:query?.b??null,freeActualBits:F,r,thirdSymbol:layerCounts[0],higherLayers:layerCounts,formalD:D,closure:piv.size,words:S.length,verifiedActualAffineRows:checked,allFreeWordsExhausted:C,actualCubicSize:query?null:21*R};
}

let out=[];
for(let m of [2,3]){
 let base=source(m,3),d=3*m,r=3*m,pairs=[];
 for(let j=0;j<m;j++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)pairs.push([3*j+a,3*j+b]);
 function cr(ell){let a=pairs.map(([i,j])=>Array.from({length:m},(_,t)=>{if(Math.floor(i/3)!==t||Math.floor(j/3)!==t)return q(0);let k=3*t+0;while(k===i||k===j)k++;return q(ell[k])}));return rank(a)}
 let actualRanks=Array.from({length:d},(_,i)=>cr(Array.from({length:d},(_,j)=>Number(i===j))));
 let allsum=Array(d).fill(1),sumRank=cr(allsum),branches=[];
 for(let b=0;b<=d;b++)branches.push(source(m,3,{coeff:allsum,b}));
 out.push({m,base,actualRanks,sumRank,branches,totalWords:branches.reduce((s,x)=>s+(x.words||0),0)});
}
return out;
