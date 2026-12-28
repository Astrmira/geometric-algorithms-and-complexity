// Independent six-readout rank4 vs complete rank<=3 actual flat closure control.
const R=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,1,1,1],[0,1,-1,2]];
const det=M=>{if(!M.length)return 1;if(M.length===1)return M[0][0];return M[0].reduce((s,v,j)=>s+(-1)**j*v*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);};
function* ch(n,k,a=0,p=[]){if(!k){yield p;return;}for(let i=a;i<=n-k;i++)yield* ch(n,k-1,i+1,[...p,i]);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rank(M){for(let k=Math.min(M.length,M[0]?.length||0);k>=1;k--)for(let I of ch(M.length,k))for(let J of ch(M[0].length,k))if(det(I.map(i=>J.map(j=>M[i][j]))))return k;return 0;}
function idx(M){const k=M.length;let d=0;for(let J of ch(M[0].length,k))d=gcd(d,Math.abs(det(M.map(r=>J.map(j=>r[j])))));return d;}
const flats=new Map();for(let t=1;t<64;t++){const S=R.map((_,i)=>i).filter(i=>(t>>i)&1),mat=S.map(i=>R[i]),k=rank(mat);const F=R.map((_,i)=>i).filter(i=>rank([...mat,R[i]])===k);flats.set(F.join(","),{F,k});}
let out=[];for(const {F,k} of flats.values()){if(!k)continue;const B=[...ch(F.length,k)].map(I=>I.map(j=>F[j])).find(I=>rank(I.map(i=>R[i]))===k),M=B.map(i=>R[i]),D=idx(M);const J=[...ch(4,k)].find(J=>det(M.map(r=>J.map(j=>r[j]))));const A=M.map(r=>J.map(j=>r[j]));const delta=det(A),P=[];
 for(let t=0;t<(1<<k);t++){const y=B.map((_,i)=>(t>>i)&1);if(idx(M.map((r,i)=>[...r,y[i]]))!==D)continue;const x=J.map((j,i)=>det(A.map((r,l)=>r.map((v,q)=>q===i?y[l]:v)))/delta);if(F.every(f=>[0,1].includes(J.reduce((s,j,i)=>s+R[f][j]*x[i],0))))P.push(y);}
 const origin=P[0],diff=P.slice(1).map(p=>p.map((v,i)=>v-origin[i]));const r=rank(diff),H=r===k?idx(Array.from({length:k},(_,i)=>diff.map(p=>p[i]))):null;out.push({F,k,D,menu:P.map(p=>p.join("")),r,H,stable:r===k&&H===D});}
const hist={};for(const o of out){let key=o.k;hist[key]=(hist[key]||0)+1;}console.log(JSON.stringify({hist,lowRankFailures:out.filter(o=>o.k<=3&&!o.stable),nonprimitive:out.filter(o=>o.k<=3&&o.D>1),full:out.filter(o=>o.k===4),flats:out}));
