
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
 return {consistent:true,rank:piv.size,part:back(null),kernel:free.map(back)};
}

const pcnt=x=>{let c=0;while(x){c+=x&1;x>>>=1}return c},masks=(n,t)=>Array.from({length:1<<n},(_,x)=>x).filter(x=>pcnt(x)<=t).sort((a,b)=>pcnt(a)-pcnt(b)||a-b),pz=n=>zero(1<<n),mon=(n,m)=>pz(n).map((_,j)=>q(Number(j===m))),muli=(p,i)=>{let a=zero(p.length);for(let j=0;j<p.length;j++)if(sg(p[j]))a[j|1<<i]=ad(a[j|1<<i],p[j]);return a},evalp=(p,a)=>p.reduce((s,x,j)=>((j&a)===j?ad(s,x):s),q(0));
function solveBorder(name,n,aw,t=2){
 let atoms=aw.map(v=>v.a),w=aw.map(v=>v.w),C=1<<n,monos=masks(n,t),evalv=p=>atoms.map(a=>evalp(p,a)),inner=(a,b)=>dot(a,b.map((x,i)=>mu(x,w[i]))),basis=[],norm=[],polys=[],h=0,gens=[],obs=[];
 // tracked rational orthogonal quotient basis
 for(let m of monos){let p=mon(n,m),v=evalv(p);for(let j=0;j<basis.length;j++){let f=di(inner(v,basis[j]),norm[j]);v=vs(v,sc(basis[j],f));p=vs(p,sc(polys[j],f))}let z=inner(v,v);if(sg(z)<0)throw Error('not PSD');if(sg(z)>0){basis.push(v);polys.push(p);norm.push(z);if(pcnt(m)<t)h++}else if(p.some(sg))gens.push(p)}
 let r=basis.length,k=r-h,coord=p=>{let v=evalv(p);return basis.map((f,j)=>di(inner(f,v),norm[j]))},mean=p=>dot(evalv(p),w);
 let X=Array.from({length:n},(_,i)=>Array.from({length:h},(_,j)=>coord(muli(polys[j],i))));
 for(let mask of monos){
  let S=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);
  for(let pat=0;pat<(1<<S.length);pat++){
   let p=mon(n,0);S.forEach((i,j)=>p=(pat>>j&1)?muli(p,i):vs(p,muli(p,i)));
   let pm=mean(p),v=coord(p);
   for(let i=0;i<n;i++){let xi=muli(p,i),xm=mean(xi),d=eq(xm,q(0))?0:eq(xm,pm)?1:null;if(d===null)continue;
    obs.push({i,v,d});let g=vs(xi,sc(p,q(d)));if(g.some(sg))gens.push(g);
   }
  }
 }
 // Fixed input I: all tracked Gram-null representatives and observed saturations.
 let initialGenerators=gens.length,layerCounts=[],rowCounts=[],newStart=h,prevStart=0,stage=0;
 while(true){
  let D=polys.length,W=D-newStart,N=n*W,eqs=[];
  if(!W)break;
  function expand(i,v){let rhs=zero(D),co=[];for(let j=0;j<D;j++)if(sg(v[j])){if(j<newStart){rhs=va(rhs,sc(X[i][j],v[j]))}else co.push([i*W+j-newStart,v[j]])}return {rhs,co}}
  for(let a=prevStart;a<newStart;a++){
   for(let i=0;i<n;i++){let U=expand(i,X[i][a]);eqs.push([U.co,vs(X[i][a],U.rhs)])}
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let U=expand(i,X[j][a]),V=expand(j,X[i][a]);eqs.push([[...U.co,...V.co.map(([l,x])=>[l,ng(x)])],vs(V.rhs,U.rhs)])}
  }
  if(stage===0)for(let {i,v,d} of obs){let U=expand(i,v);eqs.push([U.co,vs(sc(v,q(d)),U.rhs)])}
  rowCounts.push(eqs.length);
  let piv=new Map();
  for(let [co,b] of eqs){
   let row=new Map();for(let [j,x] of co)if(sg(x))row.set(j,ad(row.get(j)||q(0),x));for(let [j,x] of [...row])if(!sg(x))row.delete(j);
   for(let j of [...piv.keys()].sort((a,b)=>a-b)){let f=row.get(j);if(!f||!sg(f))continue;let [p,c]=piv.get(j);for(let [l,v] of p){let z=su(row.get(l)||q(0),mu(f,v));if(sg(z))row.set(l,z);else row.delete(l)}b=vs(b,sc(c,f))}
   if(!row.size)continue; // inconsistent lower RHS safely delayed to final original ideal and operator defect closure
   let j=Math.min(...row.keys()),f=row.get(j);for(let [l,v] of row)row.set(l,di(v,f));piv.set(j,[row,sc(b,di(q(1),f))]);
  }
  let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.has(i)),F=free.length,out=Array(N),DD=D+F;
  layerCounts.push(F);
  free.forEach((j,l)=>{out[j]=zero(DD);out[j][D+l]=q(1);polys.push(muli(polys[newStart+j%W],Math.floor(j/W)))});
  for(let j of [...piv.keys()].sort((a,b)=>b-a)){let [p,c]=piv.get(j),v=[...c,...zero(F)];for(let [l,b] of p)if(l!==j)v=vs(v,sc(out[l],b));out[j]=v}
  for(let i=0;i<n;i++){X[i]=X[i].map(v=>[...v,...zero(F)]);for(let a=0;a<W;a++)X[i].push(out[i*W+a]);}
  if(!F)break;prevStart=newStart;newStart=D;stage++;if(stage>n)throw Error('nonterminal');
 }
 let D=polys.length,mat=X.map(tr),unit=zero(D);unit[0]=q(1);
 if(mat.some(a=>a.length!==D||a[0].length!==D))throw Error('dimension');
 let monOp=[unit];for(let mask=1;mask<C;mask++){let j=31-Math.clz32(mask&(-mask));monOp.push(mv(mat[j],monOp[mask^(1<<j)]))}
 function polyOp(p){let v=zero(D);for(let m=0;m<C;m++)if(sg(p[m]))v=va(v,sc(monOp[m],p[m]));return v}
 let defects=[];
 for(let i=0;i<n;i++){let d=ms(mm(mat[i],mat[i]),mat[i]);defects.push(...tr(d));for(let j=i+1;j<n;j++)defects.push(...tr(ms(mm(mat[i],mat[j]),mm(mat[j],mat[i]))))}
 for(let p of gens)defects.push(polyOp(p));
 for(let a=0;a<D;a++){let v=zero(D);v[a]=q(1);defects.push(vs(v,polyOp(polys[a])))}
 // exact independent queue and row reduction for invariant ideal
 let piv=new Map(),queue=[];
 function reduce(v){v=v.slice();for(let j of [...piv.keys()].sort((a,b)=>a-b))if(sg(v[j]))v=vs(v,sc(piv.get(j),v[j]));return v}
 function addV(v){let z=reduce(v),j=z.findIndex(sg);if(j<0)return false;piv.set(j,sc(z,di(q(1),z[j])));queue.push(v);return true}
 for(let v of defects)addV(v);
 for(let a=0;a<queue.length;a++)for(let i=0;i<n;i++)addV(mv(mat[i],queue[a]));
 let free=Array.from({length:D},(_,i)=>i).filter(i=>!piv.has(i)),project=v=>{let z=reduce(v);return free.map(j=>z[j])},start=project(unit),S=[];
 if(start.some(sg)){
  let Q=mat.map(A=>tr(free.map(j=>project(A.map(row=>row[j])))));
  let states=[{v:start,bits:0}];
  for(let i=0;i<n;i++){let next=[];for(let st of states){let v1=mv(Q[i],st.v),v0=vs(st.v,v1);if(v0.some(sg))next.push({v:v0,bits:st.bits});if(v1.some(sg))next.push({v:v1,bits:st.bits|1<<i})}states=next;if(states.length>free.length)throw Error('too many joint words')}
  S=states.map(st=>st.bits).sort((a,b)=>a-b);
 }
 let trueS=Array.from({length:C},(_,a)=>a).filter(a=>gens.every(p=>!sg(evalp(p,a))));
 if(S.length!==trueS.length||S.some((a,j)=>a!==trueS[j]))throw Error('bad ideal support');
 let lp=null,lpdim=null,interval=null;
 if(S.length){let mom=masks(n,2*t).map(m=>[S.map((a,j)=>[j,q(Number((a&m)===m))]),mean(mon(n,m))]),sol=lin(S.length,mom);if(!sol.consistent)lp=false;else {
   lpdim=sol.kernel.length;if(lpdim>1)throw Error('fixed controls LP beyond line');
   if(!lpdim)lp=sol.part.every(x=>sg(x)>=0);
   else {let lo=null,hi=null,consistent=true,v=sol.kernel[0];for(let j=0;j<v.length;j++){if(!sg(v[j])){if(sg(sol.part[j])<0)consistent=false;continue}let d=di(ng(sol.part[j]),v[j]);if(sg(v[j])>0&&(!lo||sg(su(d,lo))>0))lo=d;if(sg(v[j])<0&&(!hi||sg(su(d,hi))<0))hi=d}if(lo&&hi&&sg(su(lo,hi))>0)consistent=false;lp=consistent;interval=[lo?show(lo):'-inf',hi?show(hi):'+inf'];}
  }}else lp=false;
 return{name,n,declaredAtomCount:atoms.length,Hprev:h,Htop:r,k,obs:obs.length,generators:initialGenerators,newLayerDimensions:layerCounts,equationCounts:rowCounts,formalAlgebraDim:D,idealClosureDim:piv.size,quotientDim:free.length,enumeratedWords:S.length,allSupportWordsVerified:true,momentLPFeasible:lp,momentWeightFreedom:lpdim,interval};
}
let out=[],a5=Array.from({length:32},(_,a)=>a);
out.push(solveBorder('uniform cube5',5,a5.map(a=>({a,w:q(1,32)}))));
out.push(solveBorder('signed cube5 opposite parity negative atoms',5,a5.map(a=>({a,w:a===0||a===1?q(-1,1000):q(167,5000)}))));
let a=[];
for(let j=0;j<2;j++)for(let z=0;z<(j?4:16);z++){let bits=1<<j;if(!j)bits|=z<<2;else bits|=z<<6;a.push({a:bits,w:q(1,20)})}
out.push(solveBorder('sector cube4 + cube2',8,a));
out.push(solveBorder('sharp signed cube3 empty null zero set',3,Array.from({length:8},(_,a)=>({a,w:a?q(7,48):q(-1,48)}))));
return out;
