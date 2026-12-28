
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


const bit=x=>1<<(x-1),pop=x=>{let r=0;while(x){r+=x&1;x>>>=1}return r},mask=f=>[...f].reduce((a,x)=>a|bit(Number(x)),0),name=m=>Array.from({length:8},(_,i)=>i+1).filter(i=>m&bit(i)).join('');
function run(label,faceStrings){
 let F=faceStrings.map(mask),V0=[...new Set(F.flatMap(m=>Array.from({length:8},(_,i)=>1<<i).filter(b=>b&m)))].sort((a,b)=>a-b),E0=[...new Set(F.flatMap(m=>{let v=V0.filter(b=>m&b);return [v[0]|v[1],v[0]|v[2],v[1]|v[2]]}))].sort((a,b)=>a-b);
 let degE0=E0.map(e=>F.filter(f=>(f&e)===e).length);if(degE0.some(d=>d!==2))throw Error('not closed edge');
 let V=[...V0,...E0,...F],E=[],T=[];
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if((V[i]&V[j])===V[i])E.push([i,j]);
 for(let a=0;a<V0.length;a++)for(let b=V0.length;b<V0.length+E0.length;b++)if((V[a]&V[b])===V[a])for(let c=V0.length+E0.length;c<V.length;c++)if((V[b]&V[c])===V[b])T.push([a,b,c]);
 let Inc=E.map(([a,b])=>T.map(v=>q(Number(v.includes(a)&&v.includes(b))))),D=Array.from({length:T.length},()=>[]);
 for(let row of Inc){let ids=[];row.forEach((x,i)=>{if(sg(x))ids.push(i)});if(ids.length!==2)throw Error('private edge');let [i,j]=ids;D[i].push(j);D[j].push(i)}
 let color=Array(T.length).fill(-1),parent=Array(T.length).fill(-1),Q=[0],conf=null;color[0]=0;
 for(let a=0;a<Q.length;a++){let i=Q[a];for(let j of D[i])if(color[j]<0){color[j]=1-color[i];parent[j]=i;Q.push(j)}else if(color[j]===color[i]&&!conf)conf=[i,j]}
 let odd=null;
 if(conf){
  let path=i=>{let p=[];while(i>=0){p.push(i);i=parent[i]}return p},[i,j]=conf,a=path(i),b=path(j),k=a.findIndex(x=>b.includes(x)),l=b.indexOf(a[k]);odd=[...a.slice(0,k+1),...b.slice(0,l).reverse()];if(odd.length%2!==1||odd.some((x,p)=>!D[x].includes(odd[(p+1)%odd.length])))throw Error('not odd cycle');
 }
 // Independent actual link cycles of original vertices.
 let links=V0.map(v=>{let es=F.filter(f=>f&v).map(f=>f^v),verts=[...new Set(es.flatMap(e=>V0.filter(b=>b&e)))],ds=verts.map(b=>es.filter(e=>e&b).length);return{v:name(v),vertices:verts.length,edges:es.length,allDegree2:ds.every(x=>x===2)}});
 let rk=rank(Inc),Inc2=E.map(([a,b])=>T.map(v=>q(v.includes(a)&&v.includes(b)?v.find(j=>j!==a&&j!==b)+1:0))),stackRank=rank([...Inc,...Inc2]),maxCoreRank=Math.max(...V.map((_,i)=>T.filter(t=>t.includes(i)).length));
 if(rk!==T.length-(odd?0:1))throw Error('rank/dual mismatch');
 return{label,origV:V0.length,origE:E0.length,origF:F.length,links,V:V.length,E:E.length,T:T.length,allEdgeDegree2:true,dualConnected:Q.length===T.length,dualBipartite:!odd,rank:rk,stackRank,nullity:T.length-rk,maxCoreRank,oddCycle:odd?odd.map(i=>({i,chain:T[i].map(j=>name(V[j]))})):null,R:V.length*(V.length-1)/2-E.length,physicalN:21*(V.length*(V.length-1)/2-E.length)};
}

let out=[run('projective-plane six vertex',["123","124","135","146","156","236","245","256","345","346"]),run('tetrahedron boundary',["123","124","134","234"])];
let d=4,normals=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,0,1,1],[1,0,1,1]],T0=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],P0=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)P0.push([i,j]);
let constr=[];for(let n of normals)for(let k=0;k<d;k++)constr.push(T0.map(T=>{if(!T.includes(k))return q(0);let [i,j]=T.filter(a=>a!==k);return q(2*n[i]*n[j])}));
let vector=[1,-1,0,0].map(q1=>q(q1));if(mv(constr,vector).some(sg)||rank(constr)!==3)throw Error('coupled dimension');
function contract(ell){return P0.map(P=>dot(T0.map(T=>q(P.every(i=>T.includes(i))?ell[T.find(i=>!P.includes(i))]:0)),vector))}
let c0=contract([1,1,1,1]),c1=contract([1,2,3,4]);
out.push({label:'coupled affine actual readouts',normals,T0,cubicRank:rank(constr),symbolDim:1,generator:vector.map(show),support:[T0[0],T0[1]],codegree:2,allSum: c0.map(show),indexSum:c1.map(show)});
return out;
