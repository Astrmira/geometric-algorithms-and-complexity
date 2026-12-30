
function run(){
const assert=(p,m)=>{if(!p)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sum=a=>a.reduce(add,R(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),str=a=>a[0]+"/"+a[1];
function rref(A,d){A=A.map(row=>row.map(x=>x.slice()));let piv=[],r=0;
 for(let j=0;j<d&&r<A.length;j++){let p=r;while(p<A.length&&A[p][j][0]===0n)p++;if(p===A.length)continue;[A[p],A[r]]=[A[r],A[p]];let c=A[r][j];for(let k=j;k<d;k++)A[r][k]=div(A[r][k],c);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0]){let t=A[i][j];for(let k=j;k<d;k++)A[i][k]=sub(A[i][k],mul(t,A[r][k]))}piv.push(j);r++}
 return {A,piv,rank:r}}
function nullcols(A,d){let e=rref(A,d),cols=[];for(let k=0;k<d;k++)if(!e.piv.includes(k)){let x=Array.from({length:d},()=>R(0));x[k]=R(1);e.piv.forEach((j,r)=>x[j]=neg(e.A[r][k]));cols.push(x)}return cols}
const rank=(A,d)=>rref(A,d).rank;
const fromcols=(cols,n)=>Array.from({length:n},(_,i)=>cols.map(c=>c[i]));
function owners(rows,N){let o=Array.from({length:N},()=>[]);rows.forEach((row,r)=>{assert(row.length===3&&new Set(row).size===3,"proper");row.forEach(v=>o[v].push(r))});assert(rows.length===N&&o.every(a=>a.length===3),"cubic");return o}
let four=[];for(let a of [1,-1])for(let b of [1,-1])four.push([1,a,b]);
let nine=[[1,0,0,0]];for(let a of [3,-3])for(let b of [3,-3])for(let c of [3,-3])nine.push([1,a,b,c]);
function projGood(lines,mode){let S=new Set;for(let x of lines){let w=mode===4?x.slice(1):x.slice();if(w.every(y=>!y))continue;let i=w.findIndex(y=>y!==0),sig=w[i]>0?1:-1;S.add(w.map(y=>Math.sign(y)*sig).join(","))}return S.size<=1}
function runone(rows,mode,forcedAlign){
 let N=rows.length,O=owners(rows,N),A=rows.map(row=>Array.from({length:N},(_,i)=>R(row.includes(i)?1:0))),K=fromcols(nullcols(A,N),N),initial=K[0].length,rounds=[],rejected=false,why=null;
 for(let it=0;it<=N;it++){
 let d=K[0].length;if(!d){rejected=true;why="zero kernel";break}
 let C=[],amb=0,forced=[],hist={};
 for(let v=0;v<N;v++){
 let W=O[v].map(r=>{let [a,b]=rows[r].filter(i=>i!==v);return K[a].map((x,j)=>sub(x,K[b][j]))});
 let V=mode===4?[K[v],...W]:W,rr=rank(V,d),lines=(mode===4?nine:four).filter(sig=>rank(V.map((row,i)=>[...row,R(sig[i])]),d+1)===rr);
 let key=rr+":"+lines.length;hist[key]=(hist[key]||0)+1;
 if(mode===4&&!lines.length){rejected=true;why="empty star "+v;break}
 if(!projGood(lines,mode))amb++;
 if(mode===4){let sel=lines.some(x=>x.slice(1).every(y=>!y)),uns=lines.some(x=>x.slice(1).some(y=>y));if(sel!==uns)forced.push([v,sel?1:-2])}
 let orth=nullcols(lines.map(sig=>sig.map(x=>R(x))),V.length);
 for(let l of orth)C.push(Array.from({length:d},(_,j)=>dot(l,V.map(row=>row[j]))));
 }
 if(rejected){rounds.push({d,amb,forced:forced.length,hist,rejection:why});break}
 if(forcedAlign&&forced.length>1){let [a,as]=forced[0];for(let [v,vs] of forced.slice(1))C.push(K[v].map((x,j)=>sub(mul(R(vs),x),mul(R(as),K[a][j]))))}
 let Z=nullcols(C,d),drop=d-Z.length;rounds.push({d,amb,forced:forced.length,hist,drop});if(!drop){let zero=rows.some(row=>row.every(v=>K[v].every(x=>!x[0])));if(zero){rejected=true;why="zero row"}break}
 K=K.map(row=>Z.map(x=>dot(row,x)));
 }
 return {mode,forcedAlign,initial,rounds,finalDimension:K[0].length,rejected,why}
}

function normalKey(ns){return ns.map(str).join(",")}
const nz=a=>a.some(x=>x[0]!==0n),scale=(a,c)=>a.map(x=>mul(x,c)),diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),eq=(a,b)=>a.every((x,i)=>x[0]===b[i][0]&&x[1]===b[i][1]);
function proj(a){let i=a.findIndex(x=>x[0]);return i<0?null:scale(a,div(R(1),a[i]))}
function multiple(a,f){if(!nz(a))return R(0);let i=f.findIndex(x=>x[0]);let c=div(a[i],f[i]);return eq(a,scale(f,c))?c:null}
function solve(A,b,d){let e=rref(A.map((r,i)=>[...r,b[i]]),d+1);if(e.piv.includes(d))return null;let x=Array.from({length:d},()=>R(0));e.piv.forEach((j,i)=>{if(j<d)x[j]=e.A[i][d]});return x}
function acquire(rows,K){
 let N=rows.length,d=K[0].length,F=new Map;
 for(let row of rows)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let p=proj(diff(K[row[i]],K[row[j]]));if(p)F.set(normalKey(p),p)}
 let refs=[];
 for(let f of F.values()){
  let A=[f],b=[R(1)],ok=true,moved=[];
  for(let r=0;r<N;r++){
   let nr=rows[r].map(v=>K[v]),coll=nr.every(n=>multiple(n,f)!==null);
   if(coll){if(nr.map(normalKey).sort().join("|")!==nr.map(n=>normalKey(scale(n,R(-1)))).sort().join("|")){ok=false;break}continue}
   let pairs=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let c=multiple(diff(nr[i],nr[j]),f);if(c&&c[0]!==0n)pairs.push([i,j,c])}
   assert(pairs.length<=1,"unique noncollinear parallel pair");
   if(!pairs.length){for(let n of nr){A.push(n);b.push(R(0))}}
   else{let [i,j,c]=pairs[0],k=3-i-j;A.push(nr[k]);b.push(R(0));moved.push([r,i,j,c])}
  }
  if(!ok)continue;let v=solve(A,b,d);if(!v)continue;
  let Rstar=n=>diff(n,scale(f,mul(R(2),dot(n,v))));
  assert(dot(f,v)[0]===1n&&dot(f,v)[1]===1n,"idempotent condition");
  for(let row of rows){let ns=row.map(i=>K[i]);assert(ns.map(normalKey).sort().join("|")===ns.map(n=>normalKey(Rstar(n))).sort().join("|"),"exact row permutation")}
  assert(moved.length>0,"nontrivial");
  refs.push({f,v,moved,Rstar});
 }
 let c,chosen=-1;
 for(let t=0;t<=refs.length*(d-1);t++){let q=Array.from({length:d},(_,i)=>R(BigInt(t)**BigInt(i)));if(refs.every(r=>dot(q,r.v)[0])){c=q;chosen=t;break}}assert(chosen>=0,"generic c");
 let menus=rows.map(row=>row.map((v,i)=>row.filter(u=>eq(K[u],K[v])).length===1?i:-1).filter(i=>i>=0));
 for(let ref of refs){let s=dot(c,ref.v);for(let [r,i,j,k] of ref.moved){menus[r]=menus[r].filter(t=>{let d= t===i?R(3,2):t===j?R(-3,2):R(0);return mul(s,div(d,k))[0]>=0n})}}
 let noncommuting=0;
 for(let i=0;i<refs.length;i++)for(let j=i+1;j<refs.length;j++)if(K.some(n=>!eq(refs[i].Rstar(refs[j].Rstar(n)),refs[j].Rstar(refs[i].Rstar(n)))))noncommuting++;
 return {candidates:F.size,refs,menus,noncommuting,chosen}
}
function modeSolve(rows,menus){
 let N=rows.length,O=owners(rows,N);assert(menus.every(M=>M.length>=1&&M.length<=2),"binary menus");
 let M=menus.map(x=>x.length===1?[x[0],x[0]]:x.slice()),G=Array.from({length:2*N},()=>[]),RG=Array.from({length:2*N},()=>[]);
 function edge(a,b){G[a].push(b);RG[b].push(a)}
 for(let v=0;v<N;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let r=O[v][i],s=O[v][j];for(let p=0;p<2;p++)for(let q=0;q<2;q++)if((rows[r][M[r][p]]===v)!==(rows[s][M[s][q]]===v)){edge(2*r+p,2*s+1-q);edge(2*s+q,2*r+1-p)}}
 let seen=Array(2*N).fill(false),order=[];function dfs(i){seen[i]=true;for(let j of G[i])if(!seen[j])dfs(j);order.push(i)}for(let i=0;i<2*N;i++)if(!seen[i])dfs(i);
 let comp=Array(2*N).fill(-1),k=0;function dfs2(i){comp[i]=k;for(let j of RG[i])if(comp[j]<0)dfs2(j)}
 for(let i=order.length-1;i>=0;i--)if(comp[order[i]]<0){dfs2(order[i]);k++}
 if(Array.from({length:N},(_,i)=>i).some(i=>comp[2*i]===comp[2*i+1]))return null;
 let t=Array.from({length:N},(_,i)=>M[i][comp[2*i+1]>comp[2*i]?1:0]),x=Array(N).fill(-1);
 for(let r=0;r<N;r++)for(let j=0;j<3;j++){let v=rows[r][j],b=t[r]===j?1:0;if(x[v]>=0)assert(x[v]===b,"actual consistency");x[v]=b}
 assert(rows.every(row=>row.reduce((s,v)=>s+x[v],0)===1),"exact solve");return x
}

function invariantSolve(rows,K,refs){
 let N=rows.length,d=K[0].length,classes=new Map;
 for(let Rf of refs){let key=Rf.moved.map(x=>x[0]).sort((a,b)=>a-b).join(",");if(!classes.has(key))classes.set(key,[]);classes.get(key).push(Rf)}
 let A1=[],A2=[],used=new Set;
 for(let [key,rs] of classes){
  assert(rs.length===1||rs.length===3,"support A1/A2 size");
  for(let r of key.split(",").map(Number)){assert(!used.has(r),"disjoint support classes");used.add(r)}
  if(rs.length===1)A1.push(rs[0]);
  else{
   let [f,g,h]=rs;
   let a=dot(g.f,f.v),b=dot(f.f,g.v);assert(eq([mul(a,b)],[R(1,4)]),"A2 pairing");
   for(let n of K){let T=x=>f.Rstar(g.Rstar(x));assert(eq(T(T(T(n))),n),"global order3");assert(eq(f.Rstar(g.Rstar(f.Rstar(n))),h.Rstar(n)),"third conjugate")}
   A2.push(rs)
  }
 }
 let Fcols=nullcols(refs.map(r=>r.f),d),r=Fcols.length;
 assert(r===d-A1.length-2*A2.length,"fixed dimension");
 let inv=K.map((n,i)=>refs.every(Rf=>!dot(n,Rf.v)[0])?i:-1).filter(i=>i>=0),read=inv.map(i=>Fcols.map(c=>dot(K[i],c))),basis=[];
 for(let v of read)if(rank([...basis,v],r)>basis.length)basis.push(v);
 assert(basis.length===r,"invariant material span");
 function combine(cols,co){return Array.from({length:d},(_,i)=>sum(cols.map((c,j)=>mul(c[i],co[j]))))}
 let comp=[];
 for(let rs of A2){let [f,g]=rs,V=[f.v,g.v],rp=f.moved[0][0],choices=[];
  for(let t=0;t<3;t++){let mat=rows[rp].map(v=>V.map(z=>dot(K[v],z))),rhs=rows[rp].map((_,j)=>j===t?R(1):R(-1,2));let c=solve(mat,rhs,2);if(!c)continue;let z=combine(V,c);
   let ok=f.moved.every(([rr])=>{let vals=rows[rr].map(v=>dot(K[v],z));return vals.filter(x=>eq([x],[R(1)])).length===1&&vals.every(x=>eq([x],[R(1)])||eq([x],[R(-1,2)]))});if(ok)choices.push(z)}
  if(!choices.length)return {r,A1:A1.length,A2:A2.length,rejected:true};
  comp.push(choices[0])
 }
 function absR(x){return x[0]<0n?neg(x):x}
 let scaleMismatch=A1.filter(f=>f.moved.some(row=>!eq([absR(row[3])],[absR(f.moved[0][3])]))).length;
 let found=null,profiles=0;
 for(let mask=0;mask<2**r;mask++){
  let rhs=Array.from({length:r},(_,i)=>(mask>>i)&1?R(1):R(-1,2)),co=solve(basis,rhs,r);assert(co,"basis");let hF=combine(Fcols,co),ok=true;profiles++;
  if(inv.some(v=>{let x=dot(K[v],hF);return !eq([x],[R(1)])&&!eq([x],[R(-1,2)])}))continue;
  let h=hF.slice();
  for(let f of A1){let [rr,i,j,c]=f.moved[0],k=3-i-j,z=dot(K[rows[rr][k]],hF);
   if(f.moved.some(([r2,i2,j2])=>!eq([dot(K[rows[r2][3-i2-j2]],hF)],[z]))){ok=false;break}
   let t=R(0);if(eq([z],[R(-1,2)])){if(f.moved.some(M=>!eq([absR(M[3])],[absR(c)]))){ok=false;break}t=div(R(3,2),absR(c))}
   else if(!eq([z],[R(1)])){ok=false;break}
   h=h.map((x,i)=>add(x,mul(t,f.v[i])))
  }
  if(!ok)continue;
  for(let t of comp)h=h.map((x,i)=>add(x,t[i]));
  let values=K.map(n=>dot(n,h));if(values.some(x=>!eq([x],[R(1)])&&!eq([x],[R(-1,2)])))continue;
  let word=values.map(x=>eq([x],[R(1)])?1:0);
  if(!rows.every(row=>row.reduce((s,v)=>s+word[v],0)===1))continue;found=word;break;
 }
 return {r,A1:A1.length,A2:A2.length,scaleMismatch,profiles,exact:!!found,W:found?found.reduce((s,v)=>s+v,0):null}
}
function fromRows(rows){let N=rows.length;return fromcols(nullcols(rows.map(row=>Array.from({length:N},(_,v)=>R(row.includes(v)?1:0))),N),N)}
let res=[];
let latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+(i+j)%3]);
for(let [name,rows] of [["Latin9",latin],...[3,4,6].map(m=>["pair"+m,Array.from({length:m},(_,i)=>[0,1,2].map(t=>[i,m+(i+t)%m,2*m+(i+t)%m])).flat()])]){
 let K=fromRows(rows),a=acquire(rows,K),x=modeSolve(rows,a.menus);assert(x,"exact output");
 let hist={};for(let M of a.menus)hist[M.length]=(hist[M.length]||0)+1;
 if(name==="Latin9")assert(a.refs.length===3&&a.noncommuting===3&&hist[1]===9,"noncommuting Latin");
 else assert(a.refs.length===rows.length/3&&a.noncommuting===0&&hist[2]===rows.length,"growing pair coverage");
 res.push({name,N:rows.length,d:K[0].length,candidates:a.candidates,reflections:a.refs.length,noncommuting:a.noncommuting,menuHist:hist,W:x.reduce((s,v)=>s+v,0),invariant:invariantSolve(rows,K,a.refs)})
}

for(let m of [1,2]){
 let rows=[],groups=[];
 for(let i=0;i<m;i++){let a=6*i,b=6*m+3*i;for(let t=0;t<3;t++)rows.push([a+t,a+3+t,b+t]);groups.push([a,a+1,a+2],[a+3,a+4,a+5],[a,a+1,a+3],[a+2,a+4,a+5])}
 for(let i=0;i<m;i++){let b=6*m+3*i;groups.push([b,b+1,b+2])}
 for(let i=0;i<m;i++){let b=6*m+3*i,p=6*m+3*((i+m-1)%m);groups.push([b,b+1,p+2])}
 for(let g=0;g<groups.length;g++)for(let v of groups[g])rows.push([v,9*m+2*g,9*m+2*g+1]);
 let N=21*m,d=1+4*m,K=Array.from({length:N},()=>Array.from({length:d},()=>R(0)));
 for(let i=0;i<6*m;i++)K[i][0]=R(-1,2);for(let i=6*m;i<9*m;i++)K[i][0]=R(1);
 for(let g=0;g<6*m;g++){
  let p=9*m+2*g,q=p+1;K[p][0]=K[q][0]=g<4*m?R(1,4):R(-1,2);
  if(g<4*m){K[p][1+g]=R(1);K[q][1+g]=R(-1)}
 }
 assert(rank(K,d)===d&&rows.every(row=>Array.from({length:d},(_,i)=>sum(row.map(v=>K[v][i]))).every(x=>!x[0])),"known saturated K");
 let a=acquire(rows,K),x=modeSolve(rows,a.menus),hist={};assert(x,"forced cover exact");for(let M of a.menus)hist[M.length]=(hist[M.length]||0)+1;
 assert(a.refs.length===4*m&&hist[1]===9*m&&hist[2]===12*m,"forced reflection cover");
 res.push({name:"forced"+m,N,d,candidates:a.candidates,reflections:a.refs.length,noncommuting:a.noncommuting,menuHist:hist,W:x.reduce((s,v)=>s+v,0),invariant:invariantSolve(rows,K,a.refs)})
}

 // Multi-row A1 scale-mismatch control on the forced N21 actual base.
 // Retain one extra shared b-private difference with unequal left/right scale.
 let rows=[],groups=[],m=1,N=21,d=6;
 for(let t=0;t<3;t++)rows.push([t,3+t,6+t]);
 groups.push([0,1,2],[3,4,5],[0,1,3],[2,4,5],[6,7,8],[6,7,8]);
 for(let g=0;g<6;g++)for(let v of groups[g])rows.push([v,9+2*g,10+2*g]);
 let K=Array.from({length:N},()=>Array.from({length:d},()=>R(0)));
 for(let i=0;i<6;i++)K[i][0]=R(-1,2);for(let i=6;i<9;i++)K[i][0]=R(1);
 for(let g=0;g<6;g++){let p=9+2*g,q=p+1;K[p][0]=K[q][0]=g<4?R(1,4):R(-1,2);if(g<4){K[p][1+g]=R(1);K[q][1+g]=R(-1)}else{K[p][5]=R(g===4?1:2);K[q][5]=R(g===4?-1:-2)}}
 assert(rank(K,d)===d,"scaled b chart");
 let a=acquire(rows,K),q=invariantSolve(rows,K,a.refs);assert(q.A1===5&&q.A2===0&&q.r===1&&q.scaleMismatch===1&&q.exact,"scale mismatch exact");
 res.push({name:"forced-scaled-b",N,d,candidates:a.candidates,reflections:a.refs.length,noncommuting:a.noncommuting,invariant:q});
return {status:"PASS",scope:"fixed proper short-girth abstract controls, exact rational reflection/group/invariant reconstruction and 2SAT",res}
}

console.log(JSON.stringify(run(),null,2));
