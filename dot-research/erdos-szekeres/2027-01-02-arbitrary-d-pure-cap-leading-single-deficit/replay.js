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
function build(M,pure){
 let D=M.length,m=Math.max(...M),X=1000n*BigInt(m+1),Y=1000000n*BigInt(D+1)**2n*BigInt(m+1)**2n,P=[],lev=[];
 for(let r=1;r<=D;r++){let x=BigInt(r)*X,y=-BigInt(r*r)*Y,d=0n;for(let i=0;i<M[r-1];i++){if(!pure)d+=BigInt(1+rand(500));else d=BigInt(i*i+i);P.push([x+BigInt(i),y+d]);lev.push(r)}}
 let H=P.map(z=>z[1]).reduce(max)+1n,L=P.map(z=>z[1]).reduce(min),R=10n*(H-L+1n)*(P.at(-1)[0]-P[0][0]+1n)+1n;
 P=[[P[0][0]-R,H],...P];lev.unshift(0);
 let Q=100n*(P.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n)**4n+1n;P=P.map(([x,y])=>[Q*x+y*y,y,1n]);return {P,lev}
}

function make(M,k){let b=build(M,false),P=b.P,lev=b.lev,old=P.slice(1).map(p=>p.slice(0,2)),D=M.length,h=P[0].slice(0,2); // build new integer chart from unnormalized coordinates instead to insert I low.
 let minY=old.map(p=>p[1]).reduce(min),lowX=old[0][0]-100000n,Q=[];let y=minY-100000n;
 for(let i=0;i<k;i++){y+=BigInt(1+rand(1000));Q.push([lowX+BigInt(i*1000+rand(1000)),y])}
 Q=Q.concat(old);lev=[0,...Array(k).fill(0),...lev.slice(1)];
 let maxY=Q.map(p=>p[1]).reduce(max)+1n,minY0=Q.map(p=>p[1]).reduce(min),R=10n*(maxY-minY0+1n)*(Q.at(-1)[0]-Q[0][0]+1n)+1n,scale=100n*(Q.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n)**4n+1n;
 Q=[[Q[0][0]-R,maxY],...Q].map(([x,y])=>[scale*x+y*y,y,1n]);return{P:Q,lev,D,k}}

let stats={stocks:0,levels:0,labels:0,isolates:0,deficitOne:0,nonpositive:0,splitCopies:0,assignedRankChecks:0,grades:0,fullHorizonStocks:0,minHorizonGrades:0,equalities:0,literalChains:0,literalRankChecks:0,headCounter:0};
function targeted(D,k){let P=[],lev=[];for(let i=0;i<k;i++){P.push([BigInt(i),BigInt((2*k+1)*i-i*i)]);lev.push(0)}
 for(let r=1;r<=D;r++){P.push([BigInt(k+r),10000000n*BigInt(D+k+1)-10000n*BigInt(r*r)]);lev.push(r)}
 let H=P.map(p=>p[1]).reduce(max)+1n,L=P.map(p=>p[1]).reduce(min),R=10n*(H-L+1n)*(P.at(-1)[0]-P[0][0]+1n)+1n;P=[[P[0][0]-R,H],...P];lev.unshift(0);
 let Q=100n*(P.map(p=>p[1]<0n?-p[1]:p[1]).reduce(max)+1n)**4n+1n;P=P.map(([x,y])=>[Q*x+y*y,y,1n]);return{P,lev,D,k}
}
function literal(P,G){if(P.length>10)return;let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice());for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let j=1;j+1<I.length;j++)D.push(det(P[I[j-1]],P[I[j]],P[I[j+1]]));if(D.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1);stats.literalChains++}for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(U[i][j]===G.U[i][j]&&C[i][j]===G.C[i][j]);stats.literalRankChecks+=2}}
function test(q,want=false){let{P,lev,D,k}=q,G=geom(P),n=P.length,u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r)),gi=geom(P.slice(1,k+1)),ui=gi.U.map((_,i)=>Math.max(...gi.U.map(r=>r[i]))),vi=gi.C.map(r=>Math.max(...r)),E=[0,...u.slice(1)],F=v.slice();F[0]=D;assert(v[0]===D);
 if(want){for(let i=1;i<=k;i++){E[i]=1+ui[i-1];F[i]=Math.max(v[i],vi[i-1]+D-2)}for(let i=k+1;i<n;i++){E[i]=Math.max(E[i],G.U[0][i]+G.C[0][i]-1);F[i]=v[i]}}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=D+G.U[i][j]+G.C[i][j]-1-F[i]-E[j];if(d>0){if(i>0&&(!want)&&rand(2))F[i]+=d;else if(want&&i>0)F[i]+=d;else E[j]+=d}}
 for(let i=1;i<n;i++)if(E[i]+F[i]<D)F[i]=D-E[i];
 for(let i=1;i<=k;i++){let def=ui[i-1]+vi[i-1]-(E[i]+F[i]-D);if(def>1)F[i]+=def-1}
 let t=E.map((v,i)=>v+F[i]-D);
 for(let i=0;i<n;i++){assert(E[i]>=u[i]&&F[i]>=v[i]&&t[i]>=0);for(let j=i+1;j<n;j++)assert(F[i]+E[j]>=D+G.U[i][j]+G.C[i][j]-1)}
 literal(P,G);
 let ids=Array.from({length:D},(_,i)=>[]),sheets=Array.from({length:D},(_,i)=>[]);
 for(let i=k+1;i<n;i++){let r=lev[i];ids[r-1].push(i);sheets[r-1].push({i,e:E[i]-r,f:F[i]-D+r})}
 let hasSplit=false,assign=[];
 for(let i=1;i<=k;i++){let delta=ui[i-1]+vi[i-1]-t[i],lo=E[i]-ui[i-1],hi=D-F[i]+vi[i-1];assert(delta===hi-lo&&delta<=1);
 if(delta<=0){let r=Math.max(1,hi);assert(r<=D&&r<=lo);ids[r-1].push(i);sheets[r-1].push({i,e:E[i]-r,f:F[i]-D+r});stats.nonpositive++;assign.push([i,r])}
 else{assert(lo>=1&&hi<=D&&hi===lo+1);for(let r of [lo,hi]){ids[r-1].push(i);sheets[r-1].push({i,e:ui[i-1],f:vi[i-1]})}hasSplit=true;stats.deficitOne++;stats.splitCopies+=2;assign.push([i,lo,hi])}
 }
 for(let r=1;r<=D;r++){let I=sheets[r-1].sort((a,b)=>a.i-b.i),Q=I.map(a=>P[a.i]),g=geom(Q),uu=g.U.map((_,i)=>Math.max(...g.U.map(z=>z[i]))),vv=g.C.map(r=>Math.max(...r));for(let i=0;i<I.length;i++){assert(I[i].e>=uu[i]&&I[i].f>=vv[i],"assigned rank");stats.assignedRankChecks+=2}}
 let N0=Math.max(...t)+(hasSplit?1:0);if(!hasSplit)stats.fullHorizonStocks++;
 for(let N=N0;N<=N0+2;N++)for(let a=0;a<=N+D;a++){let lhs=t.reduce((s,v,i)=>s+choose(N-v,a-E[i]),0n),rhs=0n,ss=choose(N,a);for(let r=0;r<=D;r++)rhs+=choose(N,a-r);
 for(let r=1;r<=D;r++)ss+=sheets[r-1].reduce((s,q)=>s+choose(N-q.e-q.f,a-r-q.e),0n);
 assert(lhs===ss&&lhs<=rhs,"assigned exact grade");stats.grades++;if(!hasSplit&&N===N0)stats.minHorizonGrades++}
 let K=Math.max(...t),mass=t.reduce((s,t)=>s+(1n<<BigInt(K-t)),0n);if(mass===BigInt(D+1)*(1n<<BigInt(K)))stats.equalities++;
 stats.stocks++;stats.levels+=D;stats.labels+=n;stats.isolates+=k;
 return{D,k,lev,P:P.map(p=>p.slice(0,2).map(String)),E,F,t,assign}
}
function counter(){let P=[[0,0],[1,12],[2,19],[3,21],[4,22],[5,26],[6,33],[7,1000],[8,900],[9,700]],Q=1000000000n;P=P.map(([x,y])=>[BigInt(x)*Q+BigInt(y)**2n,BigInt(y),1n]);let R=10000n*(P.at(-1)[0]-P[0][0]+1n);P.unshift([-R,1001n,1n]);let G=geom(P),n=P.length,D=3,E=Array(n).fill(20),F=E.slice();E[0]=0;F[0]=3;E[7]=4;F[1]=4;let u=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),v=G.C.map(r=>Math.max(...r));for(let i=0;i<n;i++){assert(E[i]>=u[i]&&F[i]>=v[i]);for(let j=i+1;j<n;j++)assert(F[i]+E[j]>=D+G.U[i][j]+G.C[i][j]-1)}let X=E.map((x,i)=>i?x-1:0),Y=F.slice(),lev=[0,0,0,0,0,0,0,0,1,2,3];for(let[i,j,num]of G.E.slice().reverse())if(i>0&&(lev[i]===0||lev[j]===0||lev[i]===lev[j])){X[i]=Math.min(X[i],X[j]-1);Y[j]=Math.min(Y[j],Y[i]-1);assert(X[i]>=0&&Y[j]>=0)}assert(X[4]===0&&Y[4]===1&&G.C[1][4]===3&&G.U[4][7]===3);stats.headCounter++;return{P:P.map(q=>q.slice(0,2).map(String)),E,F,X,Y,u,v}}
function main(mode){let samples=[test(targeted(3,5),true),test(targeted(5,8),true)],ctr=counter();for(let i=0;i<(mode==="small"?30:180);i++)test(targeted(2+rand(mode==="small"?5:12),2+rand(mode==="small"?8:15)),true);
 for(let i=0;i<(mode==="small"?150:1800);i++)test(make(Array.from({length:2+rand(mode==="small"?5:10)},()=>1+rand(6)),1+rand(8)));
 return{mode,stats,samples,ctr}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(process.argv[2]||"default"),null,2));
