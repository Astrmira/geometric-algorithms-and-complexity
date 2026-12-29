// Exact lexicographic 3D Delaunay triangulation, plus ear charge.
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}
function abs(x){return x<0n?-x:x}
function Ears(f,n){let a=new Int32Array(n);for(let z of f)for(let i of bits(z))a[i]++;return [...a.keys()].filter(i=>a[i]===1)}
function same(A,B){return A.size===B.size&&[...A].every(a=>B.has(a))}
function lexControl(o,full=true){
let n=o.perm.length,B=BigInt(n*n),L=100000n*B**4n,sg=o.signs,s=o.perm,P=s.map((x,i)=>[BigInt(x),BigInt(x*x),i<3?0n:BigInt(sg[i])*L**BigInt(i+1)]),U=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),D=P.map((p,i)=>[...U[i],N[i]]);
if(new Set(s).size!==n||s.some(x=>x<1||x>n)||sg.length!==n||sg.some(x=>x!==1&&x!==-1))throw Error('input');
let face=[new Set([7]),new Set([7])],tets=new Set,earBirth=new Set,earSum=0,stats={affine:0,physicalPower:0,contactZero:0,visibility:0,oldPower:0,hullFaces:0,incrementalTetra:0},born=[],earDebt=[0,0];
for(let i=3;i<n;i++){
let side=sg[i]>0?1:0,oldFace=face[side],oldOther=face[side^1],E=Ears(oldFace,i);born.push({newVertex:i,side,ears:E,prevCount:oldFace.size});if(i>=4){earSum+=E.length;if(E.length>2+earDebt[side])throw Error('ear debt')}for(let a of E)earBirth.add(mask([a,i]));earDebt[side]=0;earDebt[side^1]++;
let O=Array.from({length:i},(_,j)=>j).sort((a,b)=>s[a]-s[b]),q=O.findIndex(j=>s[j]>s[i]);if(q<0)q=O.length;let prev=O[(q+i-1)%i],next=O[q%i],split=mask([prev,next]);
let newF=new Set;for(let j=0;j<i;j++){let a=O[j],b=O[(j+1)%i],e=mask([a,b]);if(e!==split)newF.add(e|(1<<i))}
for(let f of oldFace)tets.add(f|(1<<i));face[side]=newF;face[side^1]=new Set([...oldOther,split|(1<<i)]);if(face[side].size!==i-1||face[side^1].size!==i-1||Ears(newF,i+1).length!==2)throw Error('fan and ear');
if(full){
for(let T of comb(i,3)){let z=mask(T);if(!oldFace.has(z)&&!oldOther.has(z))continue;let k=Array.from({length:i},(_,j)=>j).find(j=>!T.includes(j));if(k===undefined)continue;let a=det([...T,k].map(j=>U[j])),b=det([...T,i].map(j=>U[j]));if(!a||!b||((a>0n)!==(b>0n))!==oldFace.has(z))throw Error('visible hull');stats.visibility++}
for(let T of comb(i,4)){let a=det(T.map(j=>U[j])),b=det([...T,i].map(j=>D[j]));if(!a||!b||(a>0n)!==(b>0n))throw Error('later point outside old sphere');stats.oldPower++}
}
}
for(let T of comb(4,2))earBirth.add(mask(T));
let hull=new Set([...face[0],...face[1]]),hullEdges=new Set,edges=new Map,faces=new Map;
for(let z of hull){let T=bits(z);for(let A of comb(3,2))hullEdges.add(mask(A.map(j=>T[j])))}
for(let z of tets){let T=bits(z);for(let A of comb(4,2)){let m=mask(A.map(j=>T[j]));edges.set(m,(edges.get(m)||0)+1)}for(let A of comb(4,3)){let m=mask(A.map(j=>T[j]));faces.set(m,(faces.get(m)||0)+1)}}
if(edges.size!==n*(n-1)/2||tets.size!==n*(n-1)/2-2*n+3||hull.size!==2*n-4||earSum>3*(n-4))throw Error('complete edges, Euler, ears');
if(!same(hull,new Set([...faces].filter(([_,k])=>k===1).map(([z])=>z)))||[...faces.values()].some(k=>k>2))throw Error('boundary inventory');
let degree3=[...edges].filter(([z,k])=>k===3&&!hullEdges.has(z)).map(([z])=>z);if(degree3.some(z=>!earBirth.has(z))||degree3.length>3*n-6)throw Error('ear charge');
let hdeg=Array.from({length:n},()=>0);for(let z of hullEdges)for(let j of bits(z))hdeg[j]++;
if(full){
let actual=new Set;
for(let T of comb(n,4)){let M=T.map(i=>U[i]),d=det(M);if(!d)throw Error('affine GP');stats.affine++;let h=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?-N[T[i]]:x)))),sign=d>0n?1n:-1n,inside=false;for(let i=0;i<n;i++){let a=sign*(d*N[i]+U[i].reduce((s,x,j)=>s+x*h[j],0n));if(T.includes(i)){if(a)throw Error('contact zero');stats.contactZero++}else{if(!a)throw Error('cosphere');stats.physicalPower++;inside||=a<0n}}if(!inside)actual.add(mask(T))}
if(!same(actual,tets))throw Error('actual tetra inventory');
for(let T of comb(n,3)){let plus=0,minus=0;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>U[i]));if(d>0n)plus++;else if(d<0n)minus++;else throw Error('affine GP');stats.hullFaces++}if((!plus||!minus)!==hull.has(mask(T)))throw Error('actual hull inventory')}
let radon=0;for(let K of comb(n,5)){let l=K.map((_,i)=>det(K.filter((_,j)=>j!==i).map(j=>U[j]))*(i%2?-1n:1n)),p=l.map((x,i)=>x>0n?i:-1).filter(i=>i>=0);if(p.length===3)p=l.map((x,i)=>x<0n?i:-1).filter(i=>i>=0);if(p.length!==2||p.includes(4))throw Error('latest label in pair side');radon++}stats.radon=radon;
}
stats.incrementalTetra=tets.size;
return {n,L:String(L),earSum,degree3:degree3.length,degree3Pairs:degree3.map(bits),hullDegrees:hdeg,born,stats}
}
const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),R=input.map(o=>lexControl(o));console.log(JSON.stringify(R,null,2));
