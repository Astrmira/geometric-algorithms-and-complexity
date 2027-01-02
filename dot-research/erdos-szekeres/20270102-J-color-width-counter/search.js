function run(N){
let seed=0x50a31be;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
let stats={states:0,targetHeight:0,success:0,timeout:0,nodes:0,fail:0,maxHeight:0,tight:0},bad=null;
for(let t=0;t<N;t++){let n=7+rnd(13),P=[];while(P.length<n){let a=rnd(500),c=rnd(500),p=[a,c,-a-c];if(!P.some(q=>q.some((x,i)=>x===p[i])))P.push(p)}P.sort((a,b)=>a[0]-b[0]);stats.states++;
let R=[];for(let i=0;i<n;i++){let k=1;for(let j=0;j<i;j++)if(P[j][1]>P[i][1])k=Math.max(k,R[j]+1);R.push(k)}let height=Math.max(...R);if(height<4)continue;stats.targetHeight++;stats.maxHeight=Math.max(height,stats.maxHeight);
let G=B(P,1),Hs=B(P,2),V=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hs.length;j++){let[C,D]=G[i],[E,A]=Hs[j];if(D<=E){let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length)V.push({a:Math.max(A,Math.min(...T.map(p=>p[0]))),c:Math.min(C,Math.max(...S.map(p=>p[1]))),i,j})}}
let x=P[0],y=P.reduce((p,q)=>p[1]>q[1]?p:q),base=V.findIndex(b=>G[b.i][0]===y[1]&&G[b.i][1]===y[2]&&Hs[b.j][0]===x[2]&&Hs[b.j][1]===x[0]);if(base<0)throw Error('base');
let L=P.map((p,i)=>V.flatMap((b,k)=>p[0]>=b.a&&p[1]<=b.c&&((R[i]===1)===(k===base))?[k]:[])),F=P.map((p,i)=>P.flatMap((q,j)=>(p[0]-q[0])*(p[1]-q[1])<0?[j]:[])),colors=Array(n).fill(-1),nodes=0,cut=false;
function rec(k){nodes++;if(nodes>100000){cut=true;return false}if(k===n)return true;let best=-1,avail=null;for(let i=0;i<n;i++)if(colors[i]<0){let A=L[i].filter(b=>!F[i].some(j=>colors[j]===b));if(!A.length)return false;if(avail===null||A.length<avail.length){best=i;avail=A;if(A.length===1)break}}for(let b of avail){colors[best]=b;if(rec(k+1))return true;colors[best]=-1;if(cut)return false}return false}
let ok=rec(0);stats.nodes+=nodes;if(ok)stats.success++;else if(cut)stats.timeout++;else{stats.fail++;bad={P,R,F,V,L,base,nodes};break}
}
return {stats,bad}
}
console.log(JSON.stringify(run(50000),null,2));
