const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D,A}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=674837;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}







function pathS(P,i,j){let den=P[j][0]-P[i][0],num=P[j][1]-P[i][1];return num>=0n?(num+den-1n)/den:num/den;}
function close(P,h,mode){let M=1n;if(mode==='p'){for(let i=0;i<h;i++)M=M>pathS(P,i,h)?M:pathS(P,i,h)+1n;M=M>pathS(P,h,h+1)?M:pathS(P,h,h+1)+1n;}else for(let i=0;i<h;i++)M=M>pathS(P,i,h)?M:pathS(P,i,h)+1n;let mag=P.flat().map(abs).reduce((a,b)=>a>b?a:b,1n);let scale=1000n*(mag+1n)*(M+1n)*(M+1n);let Q=P.map(([x,y])=>[x*scale,y*scale]);Q.splice(h+1,0,[Q[h][0]+1n,Q[h][1]+M]);return Q}
function pad(P,E,t,D){let R=ranks(P),V=states(P,E,t,D),n=P.length,h=n-2,f=n-1;ck(E[h]===D&&t[h]===1&&V.lam[h]===D&&V.e[h]===D&&E[f]===D+1&&V.lam[f]===D+1&&V.e[f]===D+1&&t[f]===1);let Q=close(P,h,'p');Q=close(Q,Q.length-1,'f2');let EE=E.slice();EE.splice(h+1,0,D+1);EE.push(D+2);let TT=t.slice();TT.splice(h+1,0,1);TT.push(1);let DD=D+1,U=ranks(Q);for(let i=0;i<Q.length;i++){ck(U.v[i]<=2&&EE[i]>=U.u[i]&&DD+TT[i]-EE[i]>=U.v[i]);for(let j=i+1;j<Q.length;j++){ck(EE[j]-EE[i]+TT[i]>=U.U[i][j]+U.C[i][j]-1);for(let k=j+1;k<Q.length;k++)ck(area(Q,i,j,k)!==0n);}}let VV=states(Q,EE,TT,DD),map=i=>i<f?i:i+1;for(let i=0;i<n;i++){let o=map(i);ck(V.lam[i]===VV.lam[o]&&V.e[i]===VV.e[o]);for(let j=0;j<i;j++)ck(V.A[j][i]===VV.A[map(j)][o]);}ck(VV.lam[h+1]===D&&VV.e[h+1]===D+1&&VV.lam[n]===D+1&&VV.e[n]===D+1&&VV.lam[n+1]===D+2);return[Q,EE,TT,DD,n*(n-1)/2]}
let Q={stocks:0,pads:0,oldStates:0};for(let trial=0;trial<80;trial++){let D=rnd(12),P=[],E=[],t=[];for(let y=0;y<=D;y++){let Y=BigInt(y),X=1000000n;P.push([Y*X,Y*Y*X]);E.push(y);t.push(1);if(y===D||rnd(3)>0){P.push([Y*X+2n,Y*Y*X+4n*Y+3n]);E.push(y+1);t.push(y===D?1:1+rnd(2));}}Q.stocks++;for(let k=0;k<2;k++){let a=pad(P,E,t,D);[P,E,t,D]=a;Q.pads++;Q.oldStates+=a[4];}}console.log(JSON.stringify(Q));
