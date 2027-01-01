
const P=[-405573,306991,413716,445039,910427,470907,491592,508867,883664].map((y,x)=>[BigInt(x),BigInt(y)]);
function det(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function direct(s){
 let n=P.length,R=Array.from({length:n},()=>Array(n).fill(-1e9));for(let a=0;a<n;a++){R[a][a]=0;let A=Array.from({length:n},()=>Array(n).fill(-1e9));for(let j=a+1;j<n;j++){A[a][j]=1;for(let h=a+1;h<j;h++)for(let k=a;k<h;k++)if(det(P[k],P[h],P[j])*BigInt(s)>0n)A[h][j]=Math.max(A[h][j],A[k][h]+1);R[a][j]=Math.max(...A.map(r=>r[j]))}}return R
}
function ranks(){let n=P.length,U=direct(1),C=direct(-1);return{U,C,H:U.map((r,i)=>r.map((x,j)=>x+C[i][j])),u:U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v:C.map(r=>Math.max(...r))}}
function scan(s){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);E.sort((a,b)=>{let z=(a[2]*b[3]-b[2]*a[3])*BigInt(s);return z<0n?-1:z>0n?1:a[0]-b[0]||a[1]-b[1]});let R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e9));for(let [i,j] of E)for(let k=0;k<=i;k++)if(R[k][i]>=0)R[k][j]=Math.max(R[k][j],R[k][i]+1);return R}
function L(G,J){if(!J.length)return 0;return G.u[J[0]]+G.v[J.at(-1)]+J.slice(1).reduce((s,i,h)=>s+G.H[J[h]][i]-1,0)}
function weight(G,i,j){return 1+G.u[j]+G.v[i]-G.H[i][j]}
function jump(G,J){if(J.length<=1)return {gain:0,prefix:[]};let D=[],v=0;for(let h=0;h<J.length-1;h++){let x=weight(G,J[h],J[h+1]);D[h]=x;for(let g=0;g<h;g++)D[h]=Math.max(D[h],x+D[g]-weight(G,J[g],J[h+1]));v=Math.max(v,D[h])}return{gain:v,prefix:D}}
function two(G,J){
 let n=J.length,best=-1,full=-1,ex=null,fullEx=null;
 for(let M=0;M<3**n;M++){let a=[],b=[],z=M,count=0;for(let i of J){let c=z%3;z=Math.floor(z/3);if(c===1){a.push(i);count++}else if(c===2){b.push(i);count++}}let v=L(G,a)+L(G,b);if(v>best){best=v;ex=[a,b]}if(count===n&&v>full){full=v;fullEx=[a,b]}}
 return{best,full,ex,fullEx,jump:jump(G,J),enumerated:3**n}
}
function enumFull(G){
 let n=P.length,J=[],best=Array(n+1).fill(-1e9),W=Array(n+1),N=Array(n+1).fill(0);
 function rec(i){if(i===n){let q=J.length,z=J.reduce((s,x)=>s+L(G,x),0);N[q]++;if(z>best[q]){best[q]=z;W[q]=J.map(x=>x.slice())}return}for(let h=0;h<J.length;h++){J[h].push(i);rec(i+1);J[h].pop()}J.push([i]);rec(i+1);J.pop()}
 rec(0);best[0]=0;return{best,W,N}
}
function optional(G){
 let n=P.length,N=1<<n,Lm=Array(N);for(let M=0;M<N;M++)Lm[M]=L(G,Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)));
 let D=Array.from({length:n+1},()=>Array(N).fill(-1e9));D[0][0]=0;for(let q=1;q<=n;q++)for(let S=1;S<N;S++){let p=S&-S;for(let R=S;R;R=(R-1)&S)if(R&p)D[q][S]=Math.max(D[q][S],Lm[R]+D[q-1][S^R])}let opt=[0];for(let q=1;q<=n;q++)opt[q]=Math.max(...D[q],opt[q-1]);return opt
}

function run(){
 let G=ranks(),n=P.length,t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(!det(P[i],P[j],P[k]))throw Error("GP");t++}
 if(JSON.stringify(G.U)!==JSON.stringify(scan(1))||JSON.stringify(G.C)!==JSON.stringify(scan(-1)))throw Error("ranks");
 let F=optional(G),A=enumFull(G),N=1<<n,Lm=[],S2=[],ids=[];for(let M=0;M<N;M++){ids[M]=Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i));Lm[M]=L(G,ids[M])}
 for(let M=0;M<N;M++){let z=0;for(let R=M;;R=(R-1)&M){let B=M^R;for(let K=B;;K=(K-1)&B){z=Math.max(z,Lm[R]+Lm[K]);if(!K)break}if(!R)break}S2[M]=z}
 let opt=-1,solutions=[],pairs=0,missing=0;for(let M=1;M<N;M++)for(let R=(N-1)^M;R;R=(R-1)&((N-1)^M)){if(M>R)continue;pairs++;let z=Lm[M]+Lm[R];if(z<opt)continue;if(z>opt){opt=z;solutions=[];missing=0}let J=[ids[M],ids[R]],T=J.map(x=>two(G,x));if(T[0].best!==S2[M]||T[1].best!==S2[R])throw Error("independent optional split");if((M|R)!==N-1)missing++;solutions.push({paths:J,score:J.map(x=>L(G,x)),independentSplits:T,total:T[0].best+T[1].best,gain:T[0].best+T[1].best-z})}
 if(opt!==16||F[2]!==16||solutions.length!==4||missing!==0||solutions.some(x=>x.total!==22)||F[4]!==23||F.join(",")!==A.best.join(","))throw Error("all-optima counter");
 return{P:P.map(p=>p.map(String)),tripleChecks:t,U:G.U,C:G.C,u:G.u,v:G.v,allFullPartitions:A.N,opt:F,full:A.best,globalFourPaths:A.W[4],globalFourScores:A.W[4].map(x=>L(G,x)),allOptionalOldPairs:pairs,optimalOldPairs:solutions,omittingOptima:missing,maximumIndependentTotal:22,requiredGain:7,globalGain:F[4]-F[2]}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
