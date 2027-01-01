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

function stock(k){let D=BigInt(100*k+1),M=BigInt(10*k+10),P=[[0n,0n,1n]],ids=["a"];for(let i=1;i<=k;i++){let j=BigInt(i),d=BigInt(k-i+1),C=M**j;P.push([(D-d)*C,1n,2n*D*C]);ids.push("p"+i)}for(let i=k;i>=1;i--){let j=BigInt(i),d=BigInt(k-i+1),C=M**j;P.push([(D+d)*C,1n,2n*D*C]);ids.push("q"+i)}P.push([1n,0n,1n]);ids.push("b");return{P,ids,D,M,t:ids.slice(1,-1).map(x=>{let i=Number(x.slice(1));return i===1?k-1:k-i+1})}}
function proj(P,ids,t,K,L){let Q=P.slice(1,-1).map(([x,y,w],i)=>{let r=x+K*y,s=w-x+L*y;return {p:[r,y,r+s],id:ids[i+1],t:t[i]}}).sort((a,b)=>a.p[0]*b.p[2]<b.p[0]*a.p[2]?-1:1);return {P:[[0n,0n,1n],...Q.map(x=>x.p),[1n,0n,1n]],ids:["a",...Q.map(x=>x.id),"b"],t:Q.map(x=>x.t)}}
function ranks(P){let G=geom(P);return G.U.map((r,i)=>r.map((x,j)=>x+G.C[i][j]))}
function pin(H,t){let n=t.length+2,d=Array(n).fill(-9999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+H[i][j]-1-(i?t[i-1]:0));return d.at(-1)-1}
function cheap(H,t){let n=t.length,m=t.map((x,i)=>x===1?i+1:-1).filter(x=>x>0);assert(m.length===2);let best=-999;for(let z=0;z<4;z++){let J=[0,...m.filter((x,i)=>z&(1<<i)),n+1],v=-1;for(let j=1;j<J.length;j++)v+=H[J[j-1]][J[j]]-1-(j===1?0:1);best=Math.max(best,v)}return best}

function test(k,S){let{P,ids,D,M,t}=stock(k),n=2*k,H=ranks(P),a=Array.from({length:n},(_,i)=>H[0][i+1]-2),b=Array.from({length:n},(_,i)=>H[i+1][n+1]-2);assert(H[0][n+1]===4);let T=Math.max(...t);assert(t.reduce((v,x)=>v+(1n<<BigInt(T-x)),0n)===(2n<<BigInt(T)));for(let i=0;i<n;i++){let j=Number(ids[i+1].slice(1)),p=ids[i+1][0]==="p";assert(a[i]===(p?(j===1?0:1):k-j+1)&&b[i]===(p?k-j+1:(j===1?0:1)));assert(a[i]+b[i]===t[i]+1);for(let j=i+1;j<n;j++){assert(H[i+1][j+1]===j-i+1&&b[i]+a[j]>=H[i+1][j+1]);S.potentialChecks++}}assert(pin(H,t)===2);
 let midd=[];for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){let[x,y,w]=P[i],[u,v,z]=P[j];if(x*v<u*y&&(w-x)*v>(z-u)*y){assert(ids[i][0]==="p"&&ids[j][0]==="q"&&ids[i].slice(1)===ids[j].slice(1));midd.push([i,j])}S.middleChecks++}assert(midd.length===k);
 let Ls=["p1",...Array.from({length:k-1},(_,i)=>"q"+(i+1)),"p"+k].map(id=>{let[x,y,w]=P[ids.indexOf(id)];return[x,w-x,y]});for(let i=0;i+2<Ls.length;i++){assert(det(Ls[i],Ls[i+1],Ls[i+2])>0n);S.cupTriples++}
 let L=D*D*M**BigInt(k+5),A=proj(P,ids,t,0n,L),B=proj(P,ids,t,L,0n),f=[],r=[];for(let i=1;i<=k;i++)f.push("p"+i,"q"+i);for(let i=k;i>=1;i--)r.push("p"+i,"q"+i);assert(JSON.stringify(A.ids.slice(1,-1))===JSON.stringify(f));assert(JSON.stringify(B.ids.slice(1,-1))===JSON.stringify(r));
 let HA=ranks(A.P),HB=ranks(B.P),x=pin(HA,A.t),y=pin(HB,B.t);assert(x===k+1&&y===k+1);for(let X of [HA,HB])for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){assert(X[i][j]===j-i+1);S.transformedConvexChecks++}
 let i=A.ids.indexOf("p"+k),j=B.ids.indexOf("q"+k);assert(HA[0][i]===k+2&&HA[i][n+1]===3&&HB[0][j]===3&&HB[j][n+1]===k+2);
 S.banks++;S.labels+=n;S.rankTables+=3;S.maxK=Math.max(S.maxK,k);S.maxPenalty=Math.max(S.maxPenalty,k-1);S.profiles.push([k,2,x,y]);}
function run(mode){let S={mode,banks:0,labels:0,middleChecks:0,cupTriples:0,potentialChecks:0,transformedConvexChecks:0,rankTables:0,maxK:0,maxPenalty:0,profiles:[]},K=mode==="small"?[2,3,4,5,8,12]:[...Array.from({length:19},(_,i)=>i+2),25,30,40,50,60];for(let k of K)test(k,S);return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
