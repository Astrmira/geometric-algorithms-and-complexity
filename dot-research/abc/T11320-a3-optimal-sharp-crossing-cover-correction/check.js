function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function cr(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0n&&orient(P,c,d,a)*orient(P,c,d,b)<0n;}
function sd(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
function edgeBook(n){let E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}return {E,id};}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
let P=[[17,14],[14,14],[15,17],[8,25],[9,24],[9,23],[10009,9024],[-9996,-8995]].map(p=>p.map(BigInt)),G=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[4,6],[1,7]],Y=P.map(([x,y])=>[10n*x+9n*y,-9n*x+10n*y]),{E,id}=edgeBook(8),mask=H=>H.reduce((m,[a,b])=>m|1n<<BigInt(id[a][b]),0n),g=mask(G),Q=1000000000n,L=(M,A)=>A.reduce((s,x,i)=>s+(M>>BigInt(i)&1n?x:0n),0n);
let out={stocks:0,globalRows:0,genericOrientation:0,genericDistances:0,localRows:0,localPrunedEdges:0,localMasks:0,localFeasible:0,localCompetitors:0,crossPairs:0,duplicateFreeCrossings:0,copies:0,crossGateTests:0,base:null};
function local(S,base=false){let Rs=[];for(let s=0;s<8;s++)for(let t=0;t<8;t++)if(s!==t){let M=0n;for(let u=0;u<8;u++)if(u!==s&&sd(S,u,t)<sd(S,s,t))M|=1n<<BigInt(id[s][u]);if(!M)throw Error('row empty');Rs.push({s,t,M});out.localRows++;}
let F=Rs.filter(r=>(r.M&(r.M-1n))===0n).reduce((m,r)=>m|r.M,0n);if(F!==mask([[0,1],[1,2],[3,4],[4,5],[4,6],[1,7]])||Rs.some(r=>!(r.M&g)))throw Error('forced rows');
let low=E.map(([a,b])=>isqrt(sd(S,a,b)*Q*Q)),up=low.map((x,i)=>x*x===sd(S,...E[i])*Q*Q?x:x+1n),U=L(g&~F,up),allow=E.map((_,i)=>i).filter(i=>!(F>>BigInt(i)&1n)&&low[i]<=U);
for(let i=0;i<E.length;i++)if(!(F>>BigInt(i)&1n)&&!allow.includes(i)){if(low[i]<=U)throw Error('prune');out.localPrunedEdges++;}
let second=null,nf=0;for(let i=0;i<1<<allow.length;i++){let M=F;allow.forEach((e,k)=>{if(i>>k&1)M|=1n<<BigInt(e);});out.localMasks++;if(Rs.some(r=>!(r.M&M)))continue;out.localFeasible++;nf++;if(M!==g){let w=L(M&~F,low);if(w<=U)throw Error('not unique optimum');if(second===null||w<second)second=w;out.localCompetitors++;}}
let rr=Rs.filter(r=>!(r.M&F)).map(r=>({s:r.s,t:r.t,edges:E.filter((_,i)=>r.M>>BigInt(i)&1n)}));
let X=[];for(let i=0;i<G.length;i++)for(let j=0;j<i;j++)if(cr(S,...G[i],...G[j]))X.push([i,j]);if(!X.some(([a,b])=>X.some(([c,d])=>a!==c&&a!==d&&b!==c&&b!==d)))throw Error('no 2-disjoint crosses');out.crossPairs+=X.length;out.duplicateFreeCrossings+=2;
if(base)out.base={F:E.filter((_,i)=>F>>BigInt(i)&1n),residualRows:rr,allow:allow.map(i=>E[i]),lo:L(g&~F,low).toString(),up:U.toString(),second:second.toString(),masks:1<<allow.length,feasible:nf,crosses:X.map(x=>x.map(i=>G[i]))};
}
local(P,true);
let D=1000000000000n,rng=seedRand(193117);
for(let b of [1,2,3,5,10,20]){
let S=[],H=[];for(let k=0;k<b;k++){for(let [x,y] of Y)S.push([x+D*BigInt(k),y]);for(let [a,c] of G)H.push([8*k+a,8*k+c]);if(k)H.push([8*(k-1)+6,8*k+7]);}
let S1=null;for(let a=0;a<20;a++){
let W=S.map(([x,y])=>[x*1000000n+BigInt(rng(2001)-1000),y*1000000n+BigInt(rng(2001)-1000)]),seen=new Set(),ok=true;
for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){let v=sd(W,i,j).toString();if(seen.has(v))ok=false;seen.add(v);}if(!ok)continue;
for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)if(orient(W,i,j,k)===0n)ok=false;
if(ok){S1=W;out.genericDistances+=seen.size;out.genericOrientation+=W.length*(W.length-1)*(W.length-2)/6;break;}}
if(!S1)throw Error('genericity');
let A=S1.map(()=>[]);for(let [i,j] of H){A[i].push(j);A[j].push(i);}
for(let i=0;i<S1.length;i++)for(let j=0;j<S1.length;j++)if(i!==j){if(!A[i].some(k=>sd(S1,k,j)<sd(S1,i,j)))throw Error('global nav');out.globalRows++;if(Math.floor(i/8)===Math.floor(j/8))for(let u=0;u<S1.length;u++)if(Math.floor(u/8)!==Math.floor(i/8)&&sd(S1,u,j)<=sd(S1,i,j))throw Error('external helper');}
for(let i=0;i<b;i++)local(S1.slice(i*8,i*8+8));
for(let i=0;i<b-1;i++){let d=sd(S1,8*i+6,8*(i+1)+7);for(let x=0;x<8*(i+1);x++)for(let y=8*(i+1);y<S1.length;y++){if((x!==8*i+6||y!==8*(i+1)+7)&&sd(S1,x,y)<=d)throw Error('cut min');out.crossGateTests++;}}
let q=0,r=0;for(let [a,c] of H){let d=sd(S1,a,c);if(S1.some((_,k)=>k!==a&&k!==c&&sd(S1,a,k)+sd(S1,c,k)<d))q++;if(S1.some((_,k)=>k!==a&&k!==c&&sd(S1,a,k)<d&&sd(S1,c,k)<d))r++;}
if(q!==2*b||r!==2*b||H.length-S1.length+1!==b)throw Error('sharpness');out.copies+=b;out.stocks++;
}
console.log(JSON.stringify({out,P:P.map(p=>p.map(Number)),G,Y:Y.map(p=>p.map(Number))},null,2));