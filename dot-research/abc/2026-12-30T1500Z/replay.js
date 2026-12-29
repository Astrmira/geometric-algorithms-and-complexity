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
function test(P,B,label){
let n=P.length,F=catalogue(P),strong=[],used=new Set,allEmpty=new Set(F.Empty.map(A=>A.join(','))),S0={replacement:0,disjoint:0,strongIntersectB:0,assignedTetra:0,incidence:0},h=0;
let hull=new Set,hullAdj=Array.from({length:n},()=>new Set);for(let A of comb(n,3)){let plus=0,minus=0;for(let i=0;i<n;i++)if(!A.includes(i)){let d=det([...A,i].map(j=>F.U[j]));if(d>0n)plus++;else minus++}if(!plus||!minus){for(let i of A)hull.add(i);for(let J of comb(3,2)){let a=A[J[0]],b=A[J[1]];hullAdj[a].add(b);hullAdj[b].add(a)}}}h=hull.size;
let sum=0,missing=[];
for(let T of comb(n,2)){let k=T[0]*n+T[1];if(F.pairs.has(k))continue;let S=[...(F.unlock.get(k)||[])].sort((a,b)=>a-b);if(S.length>3)throw Error('unlock');sum+=S.length-2;missing.push({T,u:S.length});if(S.length!==3)continue;
let K=[...T,...S].sort((a,b)=>a-b),A=[...S,T[0]].sort((a,b)=>a-b),D=[...S,T[1]].sort((a,b)=>a-b);if(!allEmpty.has(A.join(','))||!allEmpty.has(D.join(',')))throw Error('strong tetra');
for(let X of [A,D]){let k=X.join(',');if(used.has(k))throw Error('overlapping strong tetra');used.add(k);S0.disjoint++}
let d=det(K.map(i=>F.V[i]));for(let j=0;j<n;j++)if(!K.includes(j)){for(let r=0;r<5;r++){let Q=K.slice();Q[r]=j;let a=det(Q.map(i=>F.V[i]));if(!a||(a>0n)===(d>0n)!==T.includes(K[r]))throw Error('barycentric sign');S0.replacement++}}
strong.push({T,S,A,D});}
if(F.triples.size!==(n-2)**2+n-h+sum)throw Error('net');
let sub=null,bound=null;if(B!==null){let remain=P.filter((_,i)=>!B.includes(i)),E=catalogue(remain,false);if(E.pairs.size!==remain.length*(remain.length-1)/2)throw Error('deletion noncomplete');sub={n:remain.length,pairs:E.pairs.size,stats:E.stats};
let assigned=new Set,endpointOnly=0;for(let a of strong){let K=[...a.T,...a.S];if(!a.S.some(i=>B.includes(i)))endpointOnly++;if(!K.some(i=>B.includes(i)))throw Error('no blocker in B');S0.strongIntersectB++;let z=a.A.some(x=>B.includes(x))?a.A:a.D;if(!z.some(x=>B.includes(x))||assigned.has(z.join(',')))throw Error('assignment');assigned.add(z.join(','));S0.assignedTetra++}
sub.endpointOnly=endpointOnly;}
let degInc=Array(n).fill(0),deg=Array(n).fill(0);for(let A of F.Empty)for(let i of A)degInc[i]++;for(let k of F.pairs){deg[Math.floor(k/n)]++;deg[k%n]++}for(let i=0;i<n;i++){let e=hull.has(i)?2*deg[i]-hullAdj[i].size-2:2*deg[i]-4;if(degInc[i]!==e)throw Error('physical link f count')}S0.incidence=n;if(B!==null){let R=B.reduce((s,i)=>s+n-1-deg[i],0),H=B.reduce((s,i)=>s+(hull.has(i)?hullAdj[i].size-2:0),0),I=B.reduce((s,i)=>s+degInc[i],0);if(sub.endpointOnly>R||2*strong.length-sub.endpointOnly>I)throw Error('incidence accounting');bound={m:B.length,R,H,I,strongBound:Math.floor(B.length*(n-3)-(R+H)/2)};if(strong.length>bound.strongBound||sum>bound.strongBound)throw Error('refined bound')}
let adj=0;for(let i=0;i<strong.length;i++)for(let j=0;j<i;j++)if([strong[i].A,strong[i].D].some(A=>[strong[j].A,strong[j].D].some(B=>A.filter(x=>B.includes(x)).length===3)))adj++;
return {label,n,B,h,pairs:F.pairs.size,triples:F.triples.size,excess:F.triples.size-(n-2)**2,net:sum,strongCount:strong.length,strong,adjacentStrong:adj,sub,bound,maxIncident:Math.max(...degInc),stats:{...F.stats,...S0},missingCount:missing.length}
}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8'));const out=input.map(x=>test(x.P.map(p=>p.map(BigInt)),x.B,x.label));if(out.length!==19||out.reduce((a,x)=>a+x.strongCount,0)!==119||out.reduce((a,x)=>a+x.adjacentStrong,0)!==92)throw Error('controls');console.log(JSON.stringify(out,null,2));
