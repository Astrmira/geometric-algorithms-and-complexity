// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}



function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}

let max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
let stats={stocks:0,levels:0,labels:0,crossEdges:0,negativeCapTriples:0,witnesses:0,potentialChecks:0,grades:0,equalities:0,pure:0,literalChains:0,literalRankChecks:0};
function build(M,pure){
 let D=M.length,m=Math.max(...M),X=1000n*BigInt(m+1),Y=1000000n*BigInt(D+1)**2n*BigInt(m+1)**2n,P=[],lev=[];
 for(let r=1;r<=D;r++){let x=BigInt(r)*X,y=-BigInt(r*r)*Y,d=0n;for(let i=0;i<M[r-1];i++){if(!pure)d+=BigInt(1+rand(500));else d=BigInt(i*i+i);P.push([x+BigInt(i),y+d]);lev.push(r)}}
 let H=P.map(z=>z[1]).reduce(max)+1n,L=P.map(z=>z[1]).reduce(min),R=10n*(H-L+1n)*(P.at(-1)[0]-P[0][0]+1n)+1n;
 P=[[P[0][0]-R,H],...P];lev.unshift(0);
 let Q=100n*(P.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n)**4n+1n;P=P.map(([x,y])=>[Q*x+y*y,y,1n]);return {P,lev}
}
function check(M,pure,over){let{P,lev}=build(M,pure),G=geom(P),D=M.length,n=P.length,E=[0],F=[D];
 for(let r=1;r<=D;r++){let Q=P.filter((_,i)=>lev[i]===r),g=geom(Q),u=g.U.map((_,i)=>Math.max(...g.U.map(z=>z[i]))),v=g.C.map(z=>Math.max(...z));for(let i=0;i<Q.length;i++){E.push(r+u[i]);F.push(D-r+v[i]);stats.witnesses+=D-1}}
 for(let[i,j,num]of G.E){if(i===0){assert(num<0n)}else if(lev[i]===lev[j])assert(num>0n);else{assert(num<0n);stats.crossEdges++}}
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)if(lev[i]!==lev[j])for(let k=j+1;k<n;k++)if(lev[j]!==lev[k]){assert(det(P[i],P[j],P[k])<0n);stats.negativeCapTriples++}
 let t=E.map((x,i)=>x+F[i]-D);
 if(over)for(let i=1;i<n;i++){E[i]+=rand(3);F[i]+=rand(3);t[i]=E[i]+F[i]-D}
 let u=G.U.map((_,i)=>Math.max(...G.U.map(z=>z[i]))),v=G.C.map(z=>Math.max(...z)),d=[];
 for(let i=0;i<n;i++){assert(E[i]>=u[i]&&F[i]>=v[i]&&t[i]>=0);d[i]=u[i];for(let j=0;j<i;j++){let H=G.U[j][i]+G.C[j][i];assert(F[j]+E[i]>=D+H-1);d[i]=Math.max(d[i],d[j]+H-1-t[j]);stats.potentialChecks++}}
 assert(Math.max(0,...d.map((x,i)=>x+v[i]-t[i]))===D&&v[0]===D,"exact D");
 if(n<=10){let U=G.U.map(r=>r.map(()=>0)),C=U.map(r=>r.slice());for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),O=[];for(let k=1;k+1<I.length;k++)O.push(det(P[I[k-1]],P[I[k]],P[I[k+1]]));if(O.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(O.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1);stats.literalChains++}for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(U[i][j]===G.U[i][j]&&C[i][j]===G.C[i][j]);stats.literalRankChecks+=2}}
 let N0=Math.max(...t),total=1n<<BigInt(N0),mass=t.reduce((s,v)=>s+(1n<<BigInt(N0-v)),0n),eq=mass===BigInt(D+1)*total;assert(mass<=BigInt(D+1)*total&&(!pure||over||eq));stats.equalities+=+eq;
 for(let N=N0;N<=N0+2;N++)for(let a=0;a<=N+D;a++){let lhs=t.reduce((s,v,i)=>s+choose(N-v,a-E[i]),0n),rhs=0n;for(let r=0;r<=D;r++)rhs+=choose(N,a-r);assert(lhs<=rhs&&(!eq||lhs===rhs));stats.grades++}
 stats.stocks++;stats.levels+=D;stats.labels+=n;stats.pure+=+pure;return{M,D,pure,over,eq,P:P.map(p=>p.slice(0,2).map(String)),E,F,t}
}
function main(mode){let selected=[check([2],true,false),check([2,3],true,false),check([3,1,2,4],true,false),check([1,2,3,1],false,true)];
 for(let D=3;D<=(mode==="small"?12:32);D++)check(Array.from({length:D},()=>1+rand(mode==="small"?3:5)),true,false);
 for(let h=0;h<(mode==="small"?100:1200);h++){let M=Array.from({length:1+rand(mode==="small"?6:15)},()=>1+rand(mode==="small"?5:7));check(M,rand(3)===0,rand(3)===0)}
 return{mode,stats,selected}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
