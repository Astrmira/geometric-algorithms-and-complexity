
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

function run(name,atoms,t,virtual=[]){
 let n=atoms[0].length,m=atoms.length,w=atoms.map(()=>q(1,m)),inner=(a,b)=>dot(a,b.map((x,i)=>mu(x,w[i]))),basis=[],norm=[],r=0,vals=S=>atoms.map(a=>q(Number(S.every(i=>a[i]))));
 for(let S of monomials(n,t)){let v=vals(S);for(let j=0;j<basis.length;j++)v=vs(v,sc(basis[j],di(inner(v,basis[j]),norm[j])));let p=inner(v,v);if(sg(p)<0)throw Error('PSD');if(sg(p)>0){basis.push(v);norm.push(p);if(S.length<t)r++}}
 let d=basis.length,k=d-r;
 if(d!==m)throw Error('control Ht must span law');
 const coord=v=>basis.map((f,j)=>di(inner(f,v),norm[j])),ops=atoms[0].map((_,i)=>tr(basis.map(h=>coord(h.map((x,a)=>mu(x,q(atoms[a][i]))))))),U=ops.map(P=>P.slice(0,r).map(row=>row.slice(r))),B=ops.map(P=>P.slice(r).map(row=>row.slice(0,r)));
 for(let i=0;i<n;i++)if(!matSame(mm(ops[i],ops[i]),ops[i]))throw Error('not projection');
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!matSame(mm(ops[i],ops[j]),mm(ops[j],ops[i])))throw Error('not commuting');
 let R=[],rows0=0;
 for(let i=0;i<n;i++)for(let l=0;l<r;l++){let row=zero(n*k);for(let a=0;a<k;a++)row[i*k+a]=U[i][l][a];R.push(row)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=0;l<r;l++){let row=zero(n*k);for(let a=0;a<k;a++){row[j*k+a]=U[i][l][a];row[i*k+a]=ng(U[j][l][a]);}R.push(row)}
 let bareKernel=n*k-rank(R);rows0=R.length;
 let pins=0,nonzeroPinRows=0;
 for(let S of monomials(n,t))for(let pattern=0;pattern<(1<<S.length);pattern++){
  let pv=atoms.map(a=>q(Number(S.every((i,j)=>a[i]===(pattern>>j&1))))),pc=coord(pv),pmean=inner(basis[0],pv);
  for(let i=0;i<n;i++){
   let vmean=inner(basis[0],pv.map((x,a)=>mu(x,q(atoms[a][i])))),delta=eq(vmean,q(0))?0:eq(vmean,pmean)?1:null;if(delta===null)continue;
   pins++;if(!same(mv(ops[i],pc),sc(pc,q(delta))))throw Error('pin action');
   let row=zero(n*k);for(let j=0;j<k;j++)row[i*k+j]=mu(norm[r+j],pc[r+j]);if(row.some(sg))nonzeroPinRows++;
   R.push(row)
  }
 }
 let pinnedKernel=n*k-rank(R),virt=virtual.map(S=>{
  if(atoms.some(a=>S.reduce((s,i)=>s+a[i],0)>1))throw Error('not virtual Boolean');
  let z=B[S[0]].map(row=>row.slice());for(let i of S.slice(1))z=ma(z,B[i]);return {S,rank:rank(z)};
 });
 return{name,n,atoms:m,H1:r,H2:d,k,activeRanks:B.map(rank),bareRows:rows0,bareKernel,pins,nonzeroPinRows,pinnedKernel,virt};
}
const parity=x=>{let p=0;while(x){p^=x&1;x>>>=1}return p},out=[];
out.push(run('one full anchor and three deficient',Array.from({length:8},(_,z)=>[3,5,6,7].map(l=>1-parity(z&l))),2));
out.push(run('disjoint sector collective no actual full anchor',Array.from({length:8},(_,a)=>{let s=a>>2&1,x=a&1,y=a>>1&1;return[s,s*x,s*y,(1-s)*x,(1-s)*y]}),2,[[1,3]]));
for(let n of [4,5])out.push(run('weight at most two support n='+n,Array.from({length:1<<n},(_,a)=>Array.from({length:n},(_,j)=>a>>j&1)).filter(a=>a.reduce((s,x)=>s+x,0)<=2),2));
return out;
