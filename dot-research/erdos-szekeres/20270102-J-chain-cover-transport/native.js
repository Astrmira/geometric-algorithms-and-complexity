function run(){
let seed=0x12d94a3;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m;};
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function grid(A,n){let M=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let[i,j]of A)M[i+1][j+1]=1;for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)M[i][j]+=M[i-1][j]+M[i][j-1]-M[i-1][j-1];return M}
function dominates(A,B,n){let X=grid(A,n),Y=grid(B,n);return X.every((z,i)=>z.every((v,j)=>v>=Y[i][j]))}
function complete(A,n){let p=Array(2*n).fill(-1),S=new Set;for(let[i,j]of A){p[i]=j;S.add(j)}let k=0;for(let i=0;i<n;i++)if(p[i]<0)p[i]=n+k++;let q=0;for(let j=0;j<n;j++)if(!S.has(j))p[n+q++]=j;for(let i=k;i<n;i++)p[n+i]=n+i;return p}
function project(p,n){return p.slice(0,n).map((j,i)=>[i,j]).filter(z=>z[1]<n)}
function path(A,B,n,fn){let a=complete(A,n),b=complete(B,n),target=a.map((v,i)=>[i,v]);if(!dominates(A,B,n)||!dominates(target,b.map((v,i)=>[i,v]),2*n))throw Error('initial dominance');while(b.some((v,i)=>v!==a[i])){let i=b.findIndex((v,j)=>v!==a[j]),lo=a[i],hi=b[i],k=b.findIndex((v,j)=>j>i&&v>=lo&&v<hi);if(!(lo<hi&&k>i))throw Error('step');let old=project(b,n);[b[i],b[k]]=[b[k],b[i]];let newer=project(b,n),rem=old.filter(v=>!newer.some(w=>String(v)===String(w))),add=newer.filter(v=>!old.some(w=>String(v)===String(w)));if(!dominates(newer,old,n)||!dominates(target,b.map((v,i)=>[i,v]),2*n))throw Error('dominance');fn(old,newer,rem,add)}}
function rect(P,g,h){let[C,D]=g,[E,A]=h;if(D>E)return null;let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(!S.length||!T.length)return null;return [Math.max(A,Math.min(...T.map(p=>p[0]))),Math.min(C,Math.max(...S.map(p=>p[1])))]}
function fits(P,Q,R){if(!Q.length)return true;if(!R)return false;for(let i=0;i<Q.length;i++){let p=P[Q[i]];if(p[0]<R[0]||p[1]>R[1]||i&&(P[Q[i-1]][0]>=p[0]||P[Q[i-1]][1]>=p[1]))return false}return true}
function dom(R,S){return !S||!!R&&R[0]<=S[0]&&R[1]>=S[1]}
function uncross(P,X,Y,L,T){if(fits(P,X,L)&&fits(P,Y,T))return [X,Y,0];if(fits(P,Y,L)&&fits(P,X,T))return[Y,X,0];for(let i=0;i<=X.length;i++)for(let j=0;j<=Y.length;j++){let A=X.slice(0,i).concat(Y.slice(j)),B=Y.slice(0,j).concat(X.slice(i));if(fits(P,A,L)&&fits(P,B,T))return[A,B,1];if(fits(P,B,L)&&fits(P,A,T))return[B,A,1]}throw Error('uncross failed '+JSON.stringify({P,X,Y,L,T}))}
let stat={stocks:0,rotations:0,roleMoves:[0,0,0,0],oppositeSwaps:0,bothRectangles:0,oneRectangle:0,zeroRectangle:0,tailSwaps:0,tailShared:0,incidenceChecks:0,initialIncidences:0,overlapInitial:0};
function synthetic(){
let P=[[1,1,-2],[4,3,-7],[2,2,-4],[5,5,-10]],x=[0,1],y=[2,3],L=[0,6],T=[2,4],U=uncross(P,x,y,L,T);if(U[2]!==1)throw Error('wanted crossed');
let Q=[[1,1,-2],[3,3,-6],[4,4,-8],[2,2,-4],[5,5,-10]],X=[0,1,2],Y=[3,1,4],W=uncross(Q,X,Y,[0,6],[2,4]);if(W[2]!==1||!W[0].includes(1)||!W[1].includes(1))throw Error('shared copy');return {P,x,y,L,T,U,Q,X,Y,W}
}
for(let s=0;s<1500;s++){let n=3+rnd(9),P=[];while(P.length<n){let a=rnd(500),c=rnd(500),p=[a,c,-a-c];if(!P.some(q=>q.some((x,i)=>x===p[i])))P.push(p)}let keep=P.flatMap((p,i)=>rnd(4)?[i]:[]);stat.stocks++;
for(let r=0;r<3;r++){let X=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),Q=keep.map(i=>X[i]),K={};for(let t of [1,2]){let I=X.map(p=>p[t]).sort((a,b)=>b-a),O=X.map(p=>p[(t+1)%3]).sort((a,b)=>a-b),map=B=>B.map(([a,c])=>[I.indexOf(a),O.indexOf(c)]);K[t]={I,O,old:map(B(Q,t)),end:map(B(X,t))}}
let val=(f,t)=>[K[t].I[f[0]],K[t].O[f[1]]],name=(g,h)=>g.join(',')+';'+h.join(','),R=(g,h,W=X)=>rect(W,val(g,1),val(h,2)),cur={1:K[1].old,2:K[2].old},A=new Map;
let target=Array(n).fill(0);
for(let g of cur[1])for(let h of cur[2]){let z=R(g,h,Q),C=[];if(z){let cand=keep.filter(i=>X[i][0]>=z[0]&&X[i][1]<=z[1]).sort((i,j)=>X[i][0]-X[j][0]);for(let i of cand)if(rnd(4)&&(!C.length||X[C.at(-1)][1]<X[i][1])){C.push(i);target[i]++}}if(C.length)A.set(name(g,h),C);}
stat.initialIncidences+=target.reduce((a,b)=>a+b,0);stat.overlapInitial+=target.filter(v=>v>1).length;stat.rotations++;
function verify(){let cnt=Array(n).fill(0);for(let g of cur[1])for(let h of cur[2]){let C=A.get(name(g,h))||[];if(!fits(X,C,R(g,h)))throw Error('fit');C.forEach(i=>cnt[i]++)}if(cnt.some((v,i)=>v!==target[i]))throw Error('incidence');stat.incidenceChecks++}
verify();
for(let t of [1,2]){let other=3-t,pair=(a,b)=>t===1?[a,b]:[b,a];
path(K[t].end,cur[t],n,(old,next,rem,add)=>{
let ty=rem.length===0?(add.length?1:0):rem.length===1?2:3;stat.roleMoves[ty]++;
if(ty===2)for(let b of cur[other]){let o=pair(rem[0],b),d=pair(add[0],b),oldR=R(...o),newR=R(...d);if(!dom(newR,oldR))throw Error('expansion');let C=A.get(name(...o))||[];A.delete(name(...o));if(C.length)A.set(name(...d),C)}
if(ty===3){let loose=add.find(v=>v[0]===Math.min(...add.map(w=>w[0]))),tight=add.find(v=>v!==loose);
for(let b of cur[other]){stat.oppositeSwaps++;let o=pair(rem[0],b),p=pair(rem[1],b),l=pair(loose,b),t0=pair(tight,b),R1=R(...o),R2=R(...p),L=R(...l),T=R(...t0);if(!dom(L,R1)||!dom(L,R2))throw Error('loose');
if(R1&&R2){stat.bothRectangles++;let Aint=[Math.max(R1[0],R2[0]),Math.min(R1[1],R2[1])];if(!T||T[0]!==Aint[0]||T[1]!==Aint[1])throw Error('intersection')}
else if(R1||R2)stat.oneRectangle++;else stat.zeroRectangle++;
let X1=A.get(name(...o))||[],Y1=A.get(name(...p))||[],[U,V,sw]=uncross(X,X1,Y1,L,T);if(sw){stat.tailSwaps++;stat.tailShared+=X1.some(i=>Y1.includes(i))}A.delete(name(...o));A.delete(name(...p));if(U.length)A.set(name(...l),U);if(V.length)A.set(name(...t0),V);
}}
cur[t]=next;verify();
})}
}
}
return {synthetic:synthetic(),stat};
}
console.log(JSON.stringify(run(),null,2));
