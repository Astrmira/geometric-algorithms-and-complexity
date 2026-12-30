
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

function run(u,m){
 let groups=3*u,d=groups*m,labels=[],rows=[],readouts=[],id=(name,a,ns)=>{let i=labels.length;labels.push(name);let v=Array(d).fill(0);for(let [j,c] of ns)v[j]=c;readouts.push([a,...v]);return i};
 for(let j=0;j<d;j++)id('t'+j,0,[[j,1]]);
 let p=id('P',1,[]),f=id('F',0,[]),g=id('G',0,[]),h=id('H',0,[]);rows.push([p,f,g],[p,g,h],[p,h,f]);
 let bar=[],diff=[];
 for(let i=0;i<d;i++){bar[i]=id('bar'+i,1,[[i,-1]]);rows.push([i,bar[i],f])}
 for(let a=0;a<groups;a++){
  let anchor=a*m;
  for(let i=anchor;i<anchor+m;i++)for(let j=i+1;j<anchor+m;j++){let z=id('w'+i+'_'+j,1,[[i,-1],[j,-1]]);rows.push([i,j,z])}
  for(let i=anchor+1;i<anchor+m;i++){diff[i]=id('D'+i,0,[[i,1],[anchor,-1]]);rows.push([diff[i],anchor,bar[i]])}
 }
 for(let a=0;a<groups;a++)for(let b=0;b<groups;b++)if(a!==b&&Math.floor(a/3)===Math.floor(b/3))
  for(let i=a*m+1;i<(a+1)*m;i++)for(let j=b*m;j<(b+1)*m;j++){let z=id('Z'+i+'_'+j,1,[[i,-1],[a*m,1],[j,-1]]);rows.push([diff[i],j,z])}
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(Math.floor(i/(3*m))!==Math.floor(j/(3*m))){let z=id('across'+i+'_'+j,1,[[i,-1],[j,-1]]);rows.push([i,j,z])}
 let R=rows.length,n=labels.length;
 for(let row of rows)for(let a=0;a<=d;a++)if(row.reduce((s,i)=>s+readouts[i][a],0)!==(a===0?1:0))throw Error('affine substitution');
 let affine=lin(n,[...rows.map(row=>[row.map(i=>[i,q(1)]),q(1)]),[[[p,q(1)]],q(1)],[[[f,q(1)]],q(0)],[[[g,q(1)]],q(0)],[[[h,q(1)]],q(0)]]);
 if(!affine.consistent||affine.kernel.length!==d)throw Error('affine dimension');
 let pairs=[],pairIndex=new Map(),triples=[];
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){pairIndex.set(i*d+j,pairs.length);pairs.push([i,j]);for(let k=j+1;k<d;k++)triples.push([i,j,k])}
 let norms=readouts.map(a=>a.slice(1)),quad=lin(pairs.length,norms.map(v=>[pairs.map(([i,j],a)=>[a,q(2*v[i]*v[j])]),q(0)])),r=quad.kernel.length;
 if(r!==3*u)throw Error('second stress');
 let ctab=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?zero(r):quad.kernel.map(v=>v[pairIndex.get(Math.min(i,j)*d+Math.max(i,j))])));
 let eqs=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let k=0;k<d;k++)eqs.push([[...ctab[j][k].map((x,l)=>[i*r+l,x]),...ctab[i][k].map((x,l)=>[j*r+l,ng(x)])],q(0)]);
 let cub=lin(d*r,eqs),s=cub.kernel.length;if(s!==u)throw Error('third dimension');
 let tensor=cub.kernel.map(v=>triples.map(([i,j,k])=>dot(ctab[i][j],v.slice(k*r,(k+1)*r))));
 if(rank(tensor)!==s)throw Error('tensor basis');
 let slices=pairs.map(()=>tensor.map(()=>zero(d))),support=0;
 for(let z=0;z<triples.length;z++){let [i,j,k]=triples[z];if(tensor.some(v=>sg(v[z])))support++;let p0=pairIndex.get(i*d+j),p1=pairIndex.get(i*d+k),p2=pairIndex.get(j*d+k);
  for(let a=0;a<s;a++){slices[p0][a][k]=tensor[a][z];slices[p1][a][j]=tensor[a][z];slices[p2][a][i]=tensor[a][z]}}
 let codeg=Math.max(...slices.map(A=>Array.from({length:d},(_,i)=>i).filter(i=>A.some(v=>sg(v[i]))).length)),b=Math.max(...slices.map(rank));
 if(b!==1||codeg!==m||support!==u*m*m*m)throw Error('slice counts');
 let ws=slices.map(A=>A.find(v=>v.some(sg))).filter(Boolean),last=ws.map(v=>v.findLastIndex(sg)),ell=zero(d),M=ws.length;
 for(let j=0;j<d;j++){let forbidden=[];for(let a=0;a<ws.length;a++)if(last[a]===j){let t=q(0);for(let i=0;i<j;i++)t=ad(t,mu(ell[i],ws[a][i]));forbidden.push(di(ng(t),ws[a][j]))}let value=0;while(forbidden.some(x=>eq(x,q(value))))value++;if(value>M)throw Error('grid');ell[j]=q(value)}
 if(ws.some(v=>!sg(dot(v,ell))))throw Error('avoidance');
 function cr(v){return rank(slices.map(A=>A.map(w=>dot(w,v))))}
 let acquiredRank=cr(ell),uniformRank=cr(Array.from({length:d},()=>q(1))),maxActualRank=Math.max(...norms.map(v=>cr(v.map(x=>q(x)))));
 if(acquiredRank!==s||uniformRank!==s)throw Error('query');
 let count=0,ss=readouts.map(v=>[v[0],v.slice(1).map((c,j)=>[j,c]).filter(([,c])=>c)]);
 for(let y=0;y<(1<<d);y++){let yes=true;for(let [a,cs] of ss){let v=a;for(let [j,c] of cs)if(y>>j&1)v+=c;if(v!==0&&v!==1){yes=false;break}}if(yes)count++}
 if(count!==1+groups*(m-1))throw Error('truth count');
 return{u,m,d,n,R,physicalN:21*R,affineRank:affine.rank,r,s,support,codegree:codeg,sliceRank:b,activeSlices:M,query:ell.map(show),acquiredRank,uniformRank,maxActualRank,truthWords:count,exhaustedCoreWords:1<<d};
}
return [run(1,3),run(2,2),run(2,3)];
