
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
function check(name,atoms,w,t){
 let n=atoms[0].length,m=atoms.length,vals=S=>atoms.map(a=>q(Number(S.every(i=>a[i])))),inner=(a,b)=>dot(a,b.map((x,i)=>mu(x,w[i]))),basis=[],norm=[],r=0;
 // Orthogonal rational Gram basis. Degree t null candidates are skipped as quotient zero.
 for(let S of monomials(n,t)){
  let v=vals(S);
  for(let j=0;j<basis.length;j++)v=vs(v,sc(basis[j],di(inner(v,basis[j]),norm[j])));
  let p=inner(v,v);if(sg(p)<0)throw Error('negative Gram');
  if(sg(p)>0){basis.push(v);norm.push(p);if(S.length<t)r++}
 }
 let d=basis.length,k=d-r,H=basis.slice(0,r),E=basis.slice(r),IH=mi(r),IE=mi(k),blocks=[],active=[],inactive=[];
 if(!k)throw Error('wanted nonflat');
 for(let i=0;i<n;i++){
  let vi=vals([i]);
  let M=tr(H.map(h=>basis.map((f,j)=>di(inner(f,vi.map((x,a)=>mu(x,h[a]))),norm[j]))));
  let T=M.slice(0,r),B=M.slice(r),U=tr(B).map((row,j)=>row.map((b,l)=>di(mu(b,norm[r+l]),norm[j]))),rk=rank(B);
  if(!matSame(ms(T,mm(T,T)),mm(U,B)))throw Error('defect');
  let entry={T,B,U,rk};blocks.push(entry);
  if(!rk){inactive.push(i);continue}
  if(rk!==k)throw Error('not fullactive');
  active.push(i);
  let BU=mm(B,U),D=solvem(BU,mm(B,mm(ms(IH,T),U)));
  if(!matSame(mm(U,D),mm(ms(IH,T),U)))throw Error('bottom equation');
  let P=[...cat(T,U),...cat(B,D)];entry.D=D;entry.P=P;
  if(!matSame(mm(P,P),P))throw Error('projection');
  for(let j=0;j<d;j++)for(let l=0;l<d;l++)if(!eq(mu(norm[j],P[j][l]),mu(norm[l],P[l][j])))throw Error('not selfadjoint');
 }
 let disjoint=[],connectedPairs=[],noncommute=[],witnessComm=null;
 for(let a=0;a<active.length;a++)for(let b=a+1;b<active.length;b++){
  let i=active[a],j=active[b],X=blocks[i],Y=blocks[j],C=ms(mm(X.P,Y.P),mm(Y.P,X.P));
  if(rank(cat(X.U,Y.U))===2*k)disjoint.push([i,j]);else connectedPairs.push([i,j]);
  if(!mzero(C)){noncommute.push([i,j]);if(!witnessComm){let row=C.findIndex(r=>r.some(sg)),col=C[row].findIndex(sg);witnessComm={i,j,row,col,value:show(C[row][col])};}}
 }
 let has=(i,j)=>disjoint.some(([a,b])=>(a===i&&b===j)||(a===j&&b===i)),transverse=connectedPairs.every(([i,j])=>active.some(l=>has(i,l)&&has(j,l)));
 let incompatible=[],fullPs=blocks.map(b=>b.P);
 for(let a of inactive){
  let T=blocks[a].T,Ds=active.map(i=>{let b=blocks[i],D=solvem(mm(b.B,b.U),mm(b.B,mm(T,b.U)));if(!matSame(mm(T,b.U),mm(b.U,D)))throw Error('inactive block');return D});
  if(!Ds.every(D=>matSame(D,Ds[0])))incompatible.push(a);
  fullPs[a]=[...cat(T,mz(r,k)),...cat(mz(k,r),Ds[0])];
 }
 let accepted=!noncommute.length&&!incompatible.length,recovered=null;
 if(accepted){
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!matSame(mm(fullPs[i],fullPs[j]),mm(fullPs[j],fullPs[i])))throw Error('missed commute');
  let states=[{v:zero(d).map((_,i)=>q(Number(i===0))),bits:[]}];
  for(let i=0;i<n;i++){let next=[];for(let st of states){let v1=mv(fullPs[i],st.v),v0=vs(st.v,v1);if(v0.some(sg))next.push({v:v0,bits:[...st.bits,0]});if(v1.some(sg))next.push({v:v1,bits:[...st.bits,1]});}states=next;if(states.length>d)throw Error('too many atoms')}
  recovered=states.map(st=>({bits:st.bits.join(''),weight:dot(st.v,st.v.map((x,j)=>mu(norm[j],x)))})).sort((a,b)=>a.bits.localeCompare(b.bits));
  let wanted=atoms.map((a,i)=>({bits:a.join(''),weight:w[i]})).sort((a,b)=>a.bits.localeCompare(b.bits));
  if(recovered.length!==wanted.length||recovered.some((a,i)=>a.bits!==wanted[i].bits||!eq(a.weight,wanted[i].weight)))throw Error('distribution mismatch');
  recovered=recovered.map(a=>({...a,weight:show(a.weight)}));
 }
 return{name,n,atoms:m,psd:true,rankPrevious:r,rankTop:d,k,active,inactive,disjoint,connectedPairs,transverse,noncommute,witnessComm,incompatible,accepted,recovered};
}
const parity=x=>{let p=0;while(x){p^=x&1;x>>>=1}return p},runs=[];
for(let u of [1,2]){
 let k=1<<u,N=4*k,B=2*k,labels=Array.from({length:N},(_,i)=>i).filter(i=>i&&!(i>=B&&i<B+k)),atoms=Array.from({length:N},(_,x)=>labels.map(l=>1-parity(x&l)));
 runs.push(check('uniform character cosets k='+k,atoms,atoms.map(()=>q(1,N)),2));
}
const atoms=Array.from({length:8},(_,x)=>[x&1,x>>1&1,x>>2&1]),w=atoms.map((_,i)=>i?q(7,48):q(-1,48));runs.push(check('signed cubic pseudo law',atoms,w,2));
return runs;
