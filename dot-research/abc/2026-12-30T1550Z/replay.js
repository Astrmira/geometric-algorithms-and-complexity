// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function catalogue(P,triplesWanted=true){
let n=P.length,U=P.map(p=>[1n,...p]),nrm=P.map(p=>p.reduce((a,b)=>a+b*b,0n)),V=U.map((r,i)=>[...r,nrm[i]]),Empty=[],pairs=new Set,unlock=new Map,triples=new Set,stats={orientation:0,power:0,contacts:0};let SG=new Map;
for(let T of comb(n,4)){let M=T.map(i=>U[i]),d=det(M);if(!d)throw Error('affine GP');stats.orientation++;let sg=d>0n?1n:-1n,u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?-nrm[T[i]]:x)))),I=[];
for(let i=0;i<n;i++){let a=sg*(d*nrm[i]+U[i].reduce((s,x,j)=>s+x*u[j],0n));if(T.includes(i)){if(a)throw Error('contact');stats.contacts++;continue}if(!a)throw Error('cosphere');stats.power++;if(a<0n)I.push(i)}
if(I.length===0){Empty.push(T);for(let J of comb(4,2))pairs.add(T[J[0]]*n+T[J[1]])}
else if(I.length===1){for(let J of comb(4,2)){let k=T[J[0]]*n+T[J[1]];if(!unlock.has(k))unlock.set(k,new Set);unlock.get(k).add(I[0])}}
if(triplesWanted&&I.length<=3){for(let J of comb(4,3-I.length)){let a=[...I,...J.map(x=>T[x])].sort((a,b)=>a-b);triples.add(a.join(','))}}
}
return {U,V,pairs,unlock,Empty,triples,stats}
}

function flipControl(P,label){
let n=P.length,F=catalogue(P),strong=[],old=F.Empty.map(A=>A.slice()),allOld=new Map(old.map(A=>[A.join(','),A])),rm=new Set,added=new Map,circuits=0,radon=0,localBoundary=0,volChecks=0;
function faceMap(tets){let M=new Map;for(let T of tets)for(let I of comb(4,3)){let A=I.map(j=>T[j]),key=A.join(','),a=M.get(key)||[];a.push(T.find(i=>!A.includes(i)));M.set(key,a)}return M}
function boundary(M){return [...M].filter(([_,a])=>a.length===1).map(([k,_])=>k).sort()}
function compare(a,b){return a.join('|')===b.join('|')}
function volume(T){let d=det(T.map(i=>F.U[i]));if(!d)throw Error('nonflat tet');return d>0n?d:-d}
for(let T of comb(n,2)){let k=T[0]*n+T[1];if(F.pairs.has(k))continue;let S=[...(F.unlock.get(k)||[])].sort((a,b)=>a-b);if(S.length!==3)continue;
let K=[...T,...S].sort((a,b)=>a-b),lambda=K.map((i,j)=>det(K.filter(k=>k!==i).map(k=>F.U[k]))*(j%2?-1n:1n));if(lambda.some(x=>!x))throw Error('Radon');let sign=lambda[K.indexOf(T[0])]>0n?1n:-1n;for(let j=0;j<5;j++){if((sign*lambda[j]>0n)!==T.includes(K[j]))throw Error('circuit partition');radon++}
for(let col=0;col<4;col++)if(lambda.reduce((a,x,j)=>a+x*F.U[K[j]][col],0n))throw Error('circuit exact relation');circuits++;
let R=T.map(v=>[...S,v].sort((a,b)=>a-b)),A=[...comb(3,2)].map(J=>[...T,...J.map(i=>S[i])].sort((a,b)=>a-b));
let bR=boundary(faceMap(R)),bA=boundary(faceMap(A));if(bR.length!==6||!compare(bR,bA))throw Error('local bipyramid boundary');localBoundary+=6;
if(R.reduce((a,t)=>a+volume(t),0n)!==A.reduce((a,t)=>a+volume(t),0n))throw Error('volume identity');volChecks++;
for(let Q of R){let key=Q.join(',');if(rm.has(key)||!allOld.has(key))throw Error('strong shared old tet');rm.add(key)}
for(let Q of A){let key=Q.join(',');if(added.has(key)||allOld.has(key))throw Error('new tet collision');added.set(key,Q)}
strong.push({T,S,R,A});}
let fresh=[...old.filter(A=>!rm.has(A.join(','))),...added.values()],M0=faceMap(old),M1=faceMap(fresh),outer=boundary(M1);
if(!compare(boundary(M0),outer))throw Error('global outer boundary');let sides=0;
for(let [k,a] of M1){if(a.length>2)throw Error('nonmanifold face');if(a.length===2){let Q=k.split(',').map(Number),d=det([...Q,a[0]].map(i=>F.U[i])),e=det([...Q,a[1]].map(i=>F.U[i]));if(!d||!e||(d>0n)===(e>0n))throw Error('same side tetra');sides++}}
let E=new Map;
for(let A of fresh)for(let J of comb(4,2)){let p=A[J[0]],q=A[J[1]],k=p*n+q;if(!E.has(k))E.set(k,[]);E.get(k).push(A.join(','))}
let wanted=new Set([...F.pairs,...strong.map(a=>a.T[0]*n+a.T[1])]);if(E.size!==wanted.size||[...E.keys()].some(k=>!wanted.has(k)))throw Error('wrong edge change');
let used=new Set;for(let a of strong){let k=a.T[0]*n+a.T[1],inc=E.get(k);if(inc.length!==3||!compare(inc.slice().sort(),a.A.map(x=>x.join(',')).sort()))throw Error('new edge not degree3');for(let key of inc){if(used.has(key))throw Error('new star collision');used.add(key)}}
let h=new Set(outer.flatMap(k=>k.split(',').map(Number))).size,e=F.pairs.size,t=old.length,R=n*(n-1)/2-e,s=strong.length,net=F.triples.size-(n-2)**2-(n-h),cap=R+t;
if(t!==e-n-h+3||outer.length!==2*h-4||s>R||2*s>t||net>s||F.triples.size>(n-2)**2+n-h+Math.floor(cap/3))throw Error('global finite bound');
if(fresh.length!==t+s||E.size!==e+s||R-s+t-2*s!==cap-3*s||used.size!==3*s)throw Error('gap decomposition');
return {label,n,h,e,t,R,b3:F.triples.size,net,s,globalBound:(n-2)**2+n-h+Math.floor(cap/3),conditionalBound:(n-2)**2+n-h+Math.min(R,Math.floor(t/2)),gap:cap-3*s,missingAfter:R-s,unmatchedOld:t-2*s,newTetra:fresh.length,newEdges:E.size,newStarTetra:used.size,stats:{circuits,radon,localBoundary,volChecks,sides,outer:outer.length,oldTetra:t,newTetra:fresh.length},strong}
}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),out=input.map(x=>flipControl(x.P.map(p=>p.map(BigInt)),x.label));
if(out.length!==19||out.reduce((s,x)=>s+x.s,0)!==119||out.reduce((s,x)=>s+x.stats.sides,0)!==3420)throw Error('controls');console.log(JSON.stringify(out,null,2));
