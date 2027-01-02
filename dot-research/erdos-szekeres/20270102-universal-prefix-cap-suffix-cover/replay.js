const check=(x,m="assert")=>{if(!x)throw Error(m)};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmp=(a,b)=>cross(a,b)>0n?-1:cross(a,b)<0n?1:0;
let seed=0x71e203;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n;}
function binom(a,b){if(a<b||b<0)return 0;let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return Math.round(r);}
function make(P){
 let n=P.length,E=Array.from({length:n},()=>Array(n).fill(null));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){check(P[i][0]<P[j][0]);E[i][j]=sub(P[j],P[i]);for(let k=j+1;k<n;k++)check(cross(E[i][j],sub(P[k],P[i]))!==0n,"GP");}
 let A=Array.from({length:n},()=>Array(n).fill(0)),B=A.map(a=>a.slice()),C=A.map(a=>a.slice()),U=Array(n).fill(0),V=U.slice(),R=U.slice();
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){A[i][j]=B[i][j]=1;for(let k=0;k<i;k++){let z=cmp(E[k][i],E[i][j]);if(z<0)A[i][j]=Math.max(A[i][j],A[k][i]+1);else B[i][j]=Math.max(B[i][j],B[k][i]+1);}U[j]=Math.max(U[j],A[i][j]);let good=true;for(let k=j+1;k<n;k++)good&&=cmp(E[i][j],E[j][k])>0;if(good)R[j]=Math.max(R[j],B[i][j]);}
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){C[i][j]=1;for(let k=j+1;k<n;k++)if(cmp(E[i][j],E[j][k])>0)C[i][j]=Math.max(C[i][j],C[j][k]+1);V[i]=Math.max(V[i],C[i][j]);}
 return{E,A,B,C,U,V,R,cup:Math.max(0,...U),cap:Math.max(0,...V)};
}
function solve(P,Q,A,d,stats){
 let G=make(P),n=P.length,p=G.cap;check(G.cup<=A&&Q.every(v=>G.R[v]+G.V[v]===p&&G.V[v]<=d));
 function rec(Q,d){
  stats.rec++;Q.sort((a,b)=>a-b);if(!Q.length)return[];
  if(d===0){check(Q.length<=1&&Q[0]===n-1);return Q.slice();}
  let X=Q.filter(v=>G.V[v]===d),Y=Q.filter(v=>G.V[v]<d),U=make(X.map(i=>P[i]));check(!X.length||U.cup<=A-1&&U.cap<=d);
  let Z=X.filter((v,i)=>U.U[i]<=A-2),hi=X.filter(v=>!Z.includes(v));check(Z.length<=binom(A+d-2,d));stats.rootChecks+=X.length;
  for(let v of hi){check(A===1||U.U[X.indexOf(v)]===A-1);for(let j=v+1;j<n;j++)if(G.C[v][j]===d){check(G.R[j]===p-d+1&&G.V[j]===d-1);if(!Y.includes(j))Y.push(j);stats.promotions++;}}
  let H=[...new Set([...Z,...rec(Y,d-1)])];check(H.length<=binom(A+d-1,d));return H;
 }
 let H=rec(Q,d),K=P.map((_,j)=>j).filter(j=>!H.includes(j)),U=make(K.map(j=>P[j]));for(let v of Q)if(K.includes(v)){check(U.V[K.indexOf(v)]<G.V[v]);stats.hit++;}
 return H;
}
function pascal(p,q){if(!p||!q)return[[0n,0n]];let k=rand(2),L=pascal(p-(k?0:1),q-(k?1:0)),R=pascal(p-(k?1:0),q-(k?0:1)),M=L.concat(R).flat().reduce((a,v)=>a>(v<0n?-v:v)?a:v<0n?-v:v,1n),dx=L.at(-1)[0]-R[0][0]+1n,dy=(k?-1n:1n)*100n*(M+1n)**2n;return L.concat(R.map(([x,y])=>[x+dx,y+dy]));}
function randomStock(n){for(;;){let P=Array.from({length:n},(_,j)=>[BigInt(j),BigInt(rand(10000001)-5000000)]);let gp=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)gp&&=cross(sub(P[j],P[i]),sub(P[k],P[j]))!==0n;if(gp)return P;}}
function terminal(P,l,h,stats){
 const G=make(P),n=P.length,H=Array(n).fill(0),M=Array.from({length:n},()=>Array(n).fill(0)),LM=M.map(row=>row.slice());
 for(let j=0;j<n;j++)for(let i=0;i<j;i++)if(cmp(G.E[i][j],h)>0)H[j]=Math.max(H[j],H[i]+1);
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(cmp(G.E[i][j],h)<0){LM[i][j]=1;if(cmp(G.E[i][j],l)>0)M[i][j]=1;for(let k=j+1;k<n;k++)if(cmp(G.E[i][j],G.E[j][k])>0){if(LM[j][k])LM[i][j]=Math.max(LM[i][j],1+LM[j][k]);if(M[i][j]&&M[j][k])M[i][j]=Math.max(M[i][j],1+M[j][k]);}}
 const L=LM.map(r=>Math.max(...r)),J=M.map(r=>Math.max(...r)),p=Math.max(...H.map((q,j)=>q+L[j])),s=Math.max(...H.map((q,j)=>q+J[j]));if(p!==G.cap||p!==s||G.cup>3||Math.max(...L)>2)return null;
 // For this control verify the H transitive cap-prefix property explicitly.
 for(let v=0;v<n;v++)check(G.R[v]>=H[v]);
 let Q=H.map((q,i)=>q+L[i]===p?i:-1).filter(v=>v>=0);check(Q.every(v=>G.R[v]===H[v]&&G.V[v]===L[v]));
 let cut=solve(P,Q,3,2,stats),A=Q.filter(v=>L[v]===2),B=Q.filter(v=>L[v]===1),C=Q.filter(v=>L[v]===0),F=make(A.map(i=>P[i])),low=A.filter((v,i)=>F.U[i]<=1),high=A.filter(v=>!low.includes(v)),P0=new Set(B),P1=new Set(B.filter(v=>LM[v].some((x,j)=>x===1&&!C.includes(j))));
 for(let a of high)for(let j=a+1;j<n;j++)if(LM[a][j]===2)for(let k=j+1;k<n;k++)if(LM[j][k]&&cmp(G.E[a][j],G.E[j][k])>0){P0.add(j);if(!C.includes(k))P1.add(j);}
 check(low.length<=3&&P0.size<=3&&C.length<=1&&(!C.length||P1.size<=2));let direct=[...new Set([...low,...P1,...C])];check(direct.length<=6);let keep=P.map((_,v)=>v).filter(v=>!direct.includes(v)),E=make(keep.map(i=>P[i]));for(let v of Q)if(keep.includes(v))check(E.V[keep.indexOf(v)]<G.V[v]);
 return{p,s,Q,low,high,B,C,P0:[...P0],P1:[...P1],cut,direct};
}
function packet(mode){
 let stats={stocks:0,rootChecks:0,promotions:0,rec:0,hit:0,cases:0,roots:0,maxCover:0,terminal:0,Cpresent:0,Ccuts6:0},control=[];
 function run(P){let G=make(P);stats.stocks++;for(let d=0;d<=Math.min(G.cap,5);d++){let Q=G.R.map((r,j)=>r+G.V[j]===G.cap&&G.V[j]<=d?j:-1).filter(v=>v>=0);if(!Q.length)continue;let h=solve(P,Q,Math.max(1,G.cup),d,stats);stats.cases++;stats.roots+=Q.length;stats.maxCover=Math.max(stats.maxCover,h.length);}}
 const m=mode==="small"?16:150;for(let i=0;i<m;i++){run(randomStock(2+rand(18)));run(pascal(1+rand(4),1+rand(3)));let P=pascal(3,2),Q=make(P),D=Q.E.flat().filter(Boolean).sort(cmp),l=[D[0][0],D[0][1]-D[0][0]];for(let j=0;j<D.length;j++){if(j+1<D.length&&cmp(D[j],D[j+1])===0)continue;let a=D[j],b=D[j+1],h=b?[2n*a[0]*b[0],a[1]*b[0]+b[1]*a[0]]:[a[0],a[1]+a[0]];let T=terminal(P,l,h,stats);if(T){stats.terminal++;stats.Cpresent+=+(T.C.length>0);stats.Ccuts6+=+(T.C.length>0&&T.direct.length===6);}}}
 let explicit={"P":[["0","0"],["1","-25856964817020100"],["2","-25856964817020500"],["3","-25856964800940000"],["4","-66858263038018050535547290624040100"],["5","-66858263038018050535547290624040500"],["6","-66858263038018050535547290640120200"],["7","-66858263038018050509690325807020000"],["8","-66858263038018050509690325807019600"],["9","-66858263038018050509690325790939900"]],"l":["1","-66858263038018050509690325823100101"],"h":["4","16080900"]};let Z=terminal(explicit.P.map(p=>p.map(BigInt)),explicit.l.map(BigInt),explicit.h.map(BigInt),stats);check(Z.C.length===1&&Z.direct.length===6);let R=explicit.P.map(p=>p.map(BigInt)),H=explicit.h.map(BigInt),G=make(R),W=[];for(let a of Z.low)for(let j=a+1;j<R.length;j++)if(cmp(G.E[a][j],H)<0)for(let k=j+1;k<R.length;k++)if(cmp(G.E[j][k],H)<0&&cmp(G.E[a][j],G.E[j][k])>0)W.push([a,j,k]);for(let b of Z.B)for(let j=b+1;j<R.length;j++)if(cmp(G.E[b][j],H)<0)W.push([b,j]);for(let c of Z.C)W.push([c]);let min=Infinity,optima=0;for(let mask=0;mask<1<<R.length;mask++){let k=Array.from({length:R.length},(_,j)=>mask>>j&1).reduce((a,b)=>a+b,0);if(k>min)continue;if(W.every(w=>w.some(j=>mask>>j&1))){if(k<min){min=k;optima=0;}optima++;}}check(min===6&&optima===19);return{mode,stats,explicit:{...explicit,result:Z,witnesses:W,min,optima}};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||"default")));