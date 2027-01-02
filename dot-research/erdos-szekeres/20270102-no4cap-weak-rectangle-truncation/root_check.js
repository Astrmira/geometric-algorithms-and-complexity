const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D,A}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=674837;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}







function weak(P,E,t,D,R){let V=states(P,E,t,D),h=[],p=[];for(let y=0;y<=D;y++){let z=P.map((_,i)=>i).filter(i=>t[i]===1&&V.lam[i]===y&&V.e[i]===y&&E[i]===y);if(z.length!==1)return null;h.push(z[0]);let pk=P.map((_,i)=>i).filter(i=>t[i]===1&&V.lam[i]===y&&V.e[i]===y+1&&E[i]===y+1);if(y<D&&pk.length>1)return null;p.push(pk[0]);}let last=P.length-1;if(h.at(-1)!==last-1||t[last]!==1||E[last]!==D+1||V.lam[last]!==D+1||V.e[last]!==D+1)return null;for(let i=0;i<last;i++)if(t[i]===1&&!h.includes(i)&&!p.includes(i))return null;return{V,h,p,last}}
function legal(P,E,t,D,R){if(E.some((v,i)=>v<R.u[i]||D+t[i]-v<R.v[i]||t[i]<1))return false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(E[j]-E[i]+t[i]<R.U[i][j]+R.C[i][j]-1)return false;return true;}
function rect(P,E,t,D,R,W,a,b,suff){let {V,h,last}=W;let J=P.map((_,i)=>i).filter(i=>V.lam[i]>=a&&i<h[b]&&(suff||V.e[i]<=b));J.push(h[b],b===D?last:h[b+1]);ck(J.every((v,i)=>!i||v>J[i-1]));let pp=J.map(i=>P[i]),EE=J.map(i=>E[i]-a),tt=J.map(i=>t[i]),RR=ranks(pp),DD=b-a;ck(legal(pp,EE,tt,DD,RR),'legal truncation');let WW=weak(pp,EE,tt,DD,RR);ck(WW!==null,'weak invariant');for(let y=a;y<=b;y++){ck(J[WW.h[y-a]]===h[y],'anchor identity');if(y<b&&W.p[y]!==undefined)ck(J[WW.p[y-a]]===W.p[y],'old peak');}return J.length;}
let Q={stocks:0,rects:0,suffix:0,retained:0};for(let trial=0;trial<240;trial++){let D=2+rnd(12),P=[],E=[],t=[];for(let y=0;y<=D;y++){let Y=BigInt(y),X=1000000n;P.push([Y*X,Y*Y*X]);E.push(y);t.push(1);if(y===D||rnd(3)>0){P.push([Y*X+2n,Y*Y*X+4n*Y+3n]);E.push(y+1);t.push(y===D?1:1+rnd(2));}}let R=ranks(P);if(!legal(P,E,t,D,R))continue;let W=weak(P,E,t,D,R);if(!W)continue;Q.stocks++;for(let a=0;a<D;a++){for(let b=a+1;b<=D;b++){Q.retained+=rect(P,E,t,D,R,W,a,b,false);Q.rects++}if(a>0){Q.retained+=rect(P,E,t,D,R,W,a,D,true);Q.suffix++}}}console.log(JSON.stringify(Q));
