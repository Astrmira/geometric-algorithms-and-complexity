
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
function solveControl(name,atoms,w,t=2){
 let n=atoms[0].length,m=atoms.length,inner=(a,b)=>dot(a,b.map((x,i)=>mu(x,w[i]))),basis=[],norm=[],r=0,vals=S=>atoms.map(a=>q(Number(S.every(i=>a[i]))));
 for(let S of monomials(n,t)){let v=vals(S);for(let j=0;j<basis.length;j++)v=vs(v,sc(basis[j],di(inner(v,basis[j]),norm[j])));let p=inner(v,v);if(sg(p)<0)throw Error('not PSD');if(sg(p)>0){basis.push(v);norm.push(p);if(S.length<t)r++}}
 let d=basis.length,k=d-r,coord=v=>basis.map((f,j)=>di(inner(f,v),norm[j])),M=atoms[0].map((_,i)=>tr(basis.slice(0,r).map(h=>coord(h.map((x,a)=>mu(x,q(atoms[a][i]))))))),
 T=M.map(m=>m.slice(0,r)),B=M.map(m=>m.slice(r)),U=B.map(b=>tr(b).map((row,j)=>row.map((x,l)=>di(mu(x,norm[r+l]),norm[j])))),K=[],Eeq=[],ki=(i,a)=>i*k+a,di0=(i,a,b)=>(i*k+a)*k+b;
 for(let i=0;i<n;i++)for(let l=0;l<r;l++){K.push([U[i][l].map((x,a)=>[ki(i,a),x]),q(0)]);let rhs=mm(ms(mi(r),T[i]),U[i]);for(let b=0;b<k;b++)Eeq.push([U[i][l].map((x,a)=>[di0(i,a,b),x]),rhs[l][b]])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let rhs=ms(mm(T[j],U[i]),mm(T[i],U[j]));
  for(let l=0;l<r;l++){K.push([[...U[i][l].map((x,a)=>[ki(j,a),x]),...U[j][l].map((x,a)=>[ki(i,a),ng(x)])],q(0)]);for(let b=0;b<k;b++)Eeq.push([[...U[i][l].map((x,a)=>[di0(j,a,b),x]),...U[j][l].map((x,a)=>[di0(i,a,b),ng(x)])],rhs[l][b]])}
 }
 for(let i=0;i<n;i++)for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)Eeq.push([[[di0(i,a,b),norm[r+a]],[di0(i,b,a),ng(norm[r+b])]],q(0)]);
 let observed=0;
 for(let S of monomials(n,t))for(let pattern=0;pattern<(1<<S.length);pattern++){
   let p=atoms.map(a=>q(Number(S.every((i,j)=>a[i]===(pattern>>j&1))))),pc=coord(p),mean=inner(basis[0],p),h=pc.slice(0,r),e=pc.slice(r);
   for(let i=0;i<n;i++){let vmean=inner(basis[0],p.map((x,a)=>mu(x,q(atoms[a][i])))),delta=eq(vmean,q(0))?0:eq(vmean,mean)?1:null;if(delta===null)continue;
    observed++;K.push([e.map((x,a)=>[ki(i,a),mu(x,norm[r+a])]),q(0)]);
    if(!same(va(mv(T[i],h),mv(U[i],e)),sc(h,q(delta))))return {name,pinTopConflicting:true};
    let rhs=vs(sc(e,q(delta)),mv(B[i],h));for(let a=0;a<k;a++)Eeq.push([e.map((x,b)=>[di0(i,a,b),x]),rhs[a]]);
   }
 }
 let ker=lin(n*k,K),sol=lin(n*k*k,Eeq),res={name,n,m,r,d,k,kernelDim:ker.kernel.length,observed,linearConsistent:sol.consistent,linearRank:sol.rank};
 if(!sol.consistent)return res;
 res.linearDim=sol.kernel.length;if(ker.kernel.length!==1||sol.kernel.length!==0)throw Error('wanted K1, linear solution unique');
 let c=Array.from({length:n},(_,i)=>ker.kernel[0].slice(i*k,(i+1)*k)),D=Array.from({length:n},(_,i)=>Array.from({length:k},(_,a)=>sol.part.slice(di0(i,a,0),di0(i,a,0)+k)));
 let P=Array.from({length:n},(_,i)=>[...cat(T[i],U[i]),...cat(B[i],D[i])]);res.flatAccept=P.every((p,i)=>matSame(mm(p,p),p)&&P.every(v=>matSame(mm(p,v),mm(v,p))));
 let j=c.findIndex(v=>v.some(sg)),einner=(a,b)=>dot(a,b.map((x,l)=>mu(x,norm[r+l]))),Rj=ms(ms(D[j],mm(D[j],D[j])),mm(B[j],U[j])),den=einner(c[j],c[j]),beta=di(einner(c[j],mv(Rj,c[j])),mu(den,den));
 res.beta=show(beta);res.c=c.map(v=>v.map(show));if(sg(beta)<=0){res.nonflatAccept=false;return res}
 let z=c.map((v,i)=>v.some(sg)?di(einner(v,vs(v,mv(D[i],v))),einner(v,v)):di(einner(c[j],mv(D[i],c[j])),den)),Q=P.map((p,i)=>[...p.map((row,a)=>[...row,a<r?q(0):mu(beta,c[i][a-r])]),[...zero(r),...c[i].map((x,a)=>mu(x,norm[r+a])),z[i]]]);
 res.z=z.map(show);res.nonflatAccept=Q.every((qv,i)=>matSame(mm(qv,qv),qv)&&Q.every(v=>matSame(mm(qv,v),mm(v,qv))));
 if(res.nonflatAccept){
  let met=[...norm,beta],states=[{v:zero(d+1).map((_,i)=>q(Number(i===0))),bits:[]}];
  for(let i=0;i<n;i++){let next=[];for(let st of states){let v1=mv(Q[i],st.v),v0=vs(st.v,v1);if(v0.some(sg))next.push({v:v0,bits:[...st.bits,0]});if(v1.some(sg))next.push({v:v1,bits:[...st.bits,1]});}states=next;}
  let rec=states.map(st=>({bits:st.bits.join(''),w:dot(st.v,st.v.map((x,a)=>mu(x,met[a])))})).sort((a,b)=>a.bits.localeCompare(b.bits)),want=atoms.map((a,i)=>({bits:a.join(''),w:w[i]})).sort((a,b)=>a.bits.localeCompare(b.bits));
  if(rec.length!==want.length||rec.some((a,i)=>a.bits!==want[i].bits||!eq(a.w,want[i].w)))throw Error('bad recovered law');
  res.recovered=rec.map(a=>({bits:a.bits,w:show(a.w)}));
 }
 return res;
}
let a=Array.from({length:8},(_,z)=>[z&1,z>>1&1,z>>2&1]),out=[];
out.push(solveControl('uniform threebit cube',a,a.map(()=>q(1,8))));
out.push(solveControl('strict PSD signed cube negative atom',a,a.map((_,i)=>i?q(101,700):q(-1,100))));
let at=[];for(let j=0;j<=1;j++)for(let z=0;z<(j?4:8);z++){let v=Array(7).fill(0);v[j]=1;if(!j)for(let b=0;b<3;b++)v[2+b]=z>>b&1;else for(let b=0;b<2;b++)v[5+b]=z>>b&1;at.push(v)}
out.push(solveControl('sector cube3+cube2',at,at.map(()=>q(1,at.length))));
return out;
