
let seed=202701020947;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function perm(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const key=(p,q)=>p+","+q;
function ranks(P,sign,subset){let n=P.length,v=Array(n).fill(0);for(let i=n-1;i>=0;i--){if(!subset(i))continue;let best=0;for(let j=i+1;j<n;j++)if(subset(j)&&P[i][1]>P[j][1]&&sign*(P[j][2]-P[i][2])>0)best=Math.max(best,v[j]);v[i]=best+1}return v}
function data(P){let n=P.length,A=[],B=[],h=[];for(let j=0;j<n;j++){let H=1;for(let i=0;i<j;i++)if(P[i][1]<P[j][1])H=Math.max(H,h[i]+1);h.push(H);if(H===1)A.push(j);else if(H===2)B.push(j);else return null}if(!B.length)return null;let x=Math.max(...A.filter(i=>B.some(j=>i<j&&P[i][1]<P[j][1]))),y=B.at(-1);if(!(x<y&&P[x][1]<P[y][1]))return null;
let p=ranks(P,-1,()=>true),q=ranks(P,1,()=>true),w=ranks(P,-1,i=>P[i][1]>=P[y][1]),h2=ranks(P,1,i=>P[i][0]<=P[x][0]),wB=ranks(P,-1,i=>B.includes(i)),hA=ranks(P,1,i=>A.includes(i)&&P[i][0]<=P[x][0]);let map=new Map,dups=[];for(let i=0;i<n;i++){let k=key(p[i],q[i]);if(map.has(k)){let j=map.get(k);if(!(A.includes(j)&&B.includes(i)&&j<i&&P[j][1]<P[i][1]))throw Error("bad duplicate");dups.push({i:j,j:i,p:p[i],q:q[i],w:w[i],h:h2[j],wB:wB[i],hA:hA[j]})}else map.set(k,i)}return {P,A,B,x,y,p,q,w,h2,wB,hA,dups}}

function sample(n){let k=1+R(n-1),A=Array.from({length:k},(_,i)=>i),B=Array.from({length:n-k},(_,i)=>k+i),O=[];while(A.length||B.length){let z=A.length&&B.length?(R(2)?A:B):A.length?A:B;O.push(z.shift())}let Q=O.slice();for(let t=0;t<3*n;t++){let i=R(n-1);if(Q[i]<k&&Q[i+1]>=k){[Q[i],Q[i+1]]=[Q[i+1],Q[i]]}}let aa=0,cc=0,a=O.map(()=>aa+=1+R(77)),c=Q.map(()=>cc+=1+R(77)).reverse(),M=new Map(Q.map((x,i)=>[x,c[i]]));return O.map((x,i)=>[a[i],M.get(x),-a[i]-M.get(x)])}
function height(P,r){let order=P.slice().sort((a,b)=>a[r]-b[r]),h=[];for(let i=0;i<order.length;i++){let x=1;for(let j=0;j<i;j++)if(order[j][(r+1)%3]<order[i][(r+1)%3])x=Math.max(x,h[j]+1);h.push(x)}return Math.max(0,...h)}
function down(S,p,q){for(let i=1;i<=p;i++)for(let j=1;j<=q;j++)S.add(key(i,j))}
function fullBody(P){let S=new Set;for(let z of P){down(S,height(P.filter(w=>w[2]<=z[2]),1),height(P.filter(w=>w[2]>=z[2]),2))}return S}
function cutBody(P,ax,cy){let S=new Set,seen=new Set;function one(a,c){if(a>ax||c<cy)return;let k=key(a,c);if(seen.has(k))return;seen.add(k);let d=-a-c,p=height(P.filter(w=>w[1]>=c&&w[2]<=d),1),q=height(P.filter(w=>w[0]<=a&&w[2]>=d),2);down(S,p,q)}
for(let u of P)for(let v of P){one(u[0],v[1]);one(u[0],-u[0]-v[2]);one(-u[1]-v[2],u[1])}return {S,tests:seen.size}}

function L0(P){let h=[];for(let i=0;i<P.length;i++){let m=1;for(let j=0;j<i;j++)if(P[j][1]<P[i][1])m=Math.max(m,h[j]+1);h.push(m)}return Math.max(0,...h)}
function arcs(P){let n=P.length,C=P.map(z=>z[1]).sort((a,b)=>a-b),H=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>L0(P.slice(i).filter(z=>j>0&&z[1]<=C[j-1])))),E=[];for(let i=0;i<n;i++)for(let j=1;j<=n;j++){let d=H[i][j]-H[i+1][j]-H[i][j-1]+H[i+1][j-1];if(d!==0&&d!==1)throw Error("mixed diff");if(d)E.push([i,P.findIndex(z=>z[1]===C[j-1])])}return E}
function triSample(n){let a=0,c=0,A=Array.from({length:n},()=>a+=1+R(100)),C=perm(Array.from({length:n},()=>c+=1+R(100)));return A.map((a,i)=>[a,C[i],-a-C[i]])}
function layer(P){let h=[];for(let i=0;i<P.length;i++){let m=1;for(let j=0;j<i;j++)if(P[j][1]<P[i][1])m=Math.max(m,h[j]+1);h.push(m)}return h}

function starts(P){let s=Array(P.length).fill(1);for(let i=P.length-1;i>=0;i--)for(let j=i+1;j<P.length;j++)if(P[i][1]<P[j][1])s[i]=Math.max(s[i],s[j]+1);return s}
function debts(P){let p=ranks(P,-1,()=>true),q=ranks(P,1,()=>true),M=new Map,E=[];for(let i=0;i<P.length;i++){let k=key(p[i],q[i]),L=M.get(k)||[];if(L.length)E.push([L.at(-1),i]);L.push(i);M.set(k,L)}return {p,q,E}}

function partition(P,h,s,fa,fb){let[xa,ya]=fa,[xb,yb]=fb,ax=P[xa][0],cy=P[yb][1],non=[];for(let i=0;i<P.length;i++)if(s[i]===2&&h[i]===1)for(let j=i+1;j<P.length;j++)if(s[j]===1&&h[j]===2&&P[i][1]<P[j][1])non.push([i,j]);let side=non.length&&Math.max(...non.map(([i,j])=>P[i][0]))>ax?1:0;
if(side&&Math.min(...non.map(([i,j])=>P[j][1]))<cy)throw Error("nonmax wedge");
let XA,YA,XB,YB;if(side===0){XA=i=>h[i]===1&&P[i][0]<=ax;YA=i=>h[i]===2;XB=i=>s[i]===2&&!P.some((z,j)=>j>i&&P[i][1]<z[1]&&h[j]===2);YB=i=>h[i]===3}else{XA=i=>s[i]===3;YA=i=>h[i]===2&&!P.some((z,j)=>j<i&&z[1]<P[i][1]&&s[j]===2);XB=i=>s[i]===2;YB=i=>s[i]===1&&P[i][1]>=cy}
for(let[t,X,Y,F]of [[0,XA,YA,fa],[1,XB,YB,fb]]){let[x,y]=F,a=P[x][0],c=P[y][1];for(let i=0;i<P.length;i++){if(X(i)){if(P[i][0]>a||P.some((z,j)=>i<j&&P[i][1]<z[1]&&z[1]<c))throw Error("X boundary");if(P.some((z,j)=>i<j&&X(j)&&P[i][1]<z[1]))throw Error("X chain")}if(Y(i)){if(P[i][1]<c||P.some((z,j)=>j<i&&z[1]<P[i][1]&&z[0]>a))throw Error("Y boundary");if(P.some((z,j)=>i<j&&Y(j)&&P[i][1]<z[1]))throw Error("Y chain");if(P.some((z,j)=>i<j&&X(j)&&P[i][1]<z[1]))throw Error("backward")}}}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[i][1]<P[j][1]&&!((XA(i)&&YA(j))||(XB(i)&&YB(j))||(XA(i)&&YB(j))))throw Error("coverage");
return{side,XA,YA,XB,YB}}

function check(P,h,s,fa,fb,d){let[xa,ya]=fa,[xb,yb]=fb,da=-P[xa][0]-P[ya][1],db=-P[xb][0]-P[yb][1],{side,XA,YA,XB,YB}=partition(P,h,s,fa,fb);if(side)throw Error("sideB impossible");
let pXA=ranks(P,-1,XA),qLA=ranks(P,1,i=>P[i][0]<=P[xa][0]),pUA=ranks(P,-1,i=>P[i][1]>=P[ya][1]),qYA=ranks(P,1,YA),pXB=ranks(P,-1,XB),qLB=ranks(P,1,i=>P[i][0]<=P[xb][0]),pUB=ranks(P,-1,i=>P[i][1]>=P[yb][1]),qYB=ranks(P,1,YB),K=[cutBody(P,P[xa][0],P[ya][1]),cutBody(P,P[xb][0],P[yb][1])],F=[new Set,new Set],span=[],O={localA:0,localB:0,safeA:0,safeB:0,broad:0,monotone:0,backup:0,neither:0,Pfail:0,Qfail:0,bothBlocked:0,oneBlocked:0,cut:K[0].tests+K[1].tests,paid:0};
function options(t,i,j){let[x,y]=t?fb:fa,ax=P[x][0],cy=P[y][1],df=-ax-cy,di=P[i][2],dj=P[j][2],a=Math.min(ax,-cy-dj),c=Math.max(cy,-ax-di),W=ranks(P,-1,k=>P[k][1]>=c)[j],H=ranks(P,1,k=>P[k][0]<=a)[i];return{W,H,A:t?[pXB[i],qLB[i]]:[pXA[i],qLA[i]],B:t?[pUB[j],qYB[j]]:[pUA[j],qYA[j]],type:di<df?0:dj>df?2:1}}
function mem(t,v,z){if(v[0]>z.W||v[1]>z.H||!K[t].S.has(key(...v)))throw Error("member")}
function put(t,v){let k=key(...v);if(F[t].has(k)||!K[t].S.has(k))throw Error("collision");F[t].add(k);O.paid++}
for(let[i,j]of d.E){if(XA(i)&&YA(j)){O.localA++;let z=options(0,i,j);if(z.type!==2)mem(0,z.A,z);if(z.type!==0)mem(0,z.B,z);if(z.type===1&&(z.A[0]>z.B[0]||z.A[1]<z.B[1]))throw Error("local A order");put(0,z.type===2?z.B:z.A)}
else if(XB(i)&&YB(j)){O.localB++;let z=options(1,i,j);if(z.type!==2)mem(1,z.A,z);if(z.type!==0)mem(1,z.B,z);if(z.type===1&&(z.A[0]>z.B[0]||z.A[1]<z.B[1]))throw Error("local B order");put(1,z.type===0?z.A:z.B)}
else{if(!XA(i)||!YB(j))throw Error("span");if(P[i][2]<da){O.safeA++;let z=options(0,i,j);mem(0,z.A,z);put(0,z.A)}
else if(P[j][2]>db){O.safeB++;let z=options(1,i,j);mem(1,z.B,z);put(1,z.B)}
else{O.broad++;let A=options(0,i,j),B=options(1,i,j);mem(0,A.A,A);mem(1,B.B,B);span.push([i,j,A.A,B.B])}}}
for(let[i,j,A0,B0]of span){let a=A0[0]<=B0[0],b=A0[1]>=B0[1];if(!a)O.Pfail++;if(!b)O.Qfail++;let A=P.some((z,k)=>YA(k)&&z[2]<=da&&pUA[k]>=A0[0]&&qYA[k]<=A0[1]),B=P.some((z,k)=>XB(k)&&z[2]>=db&&pXB[k]<=B0[0]&&qLB[k]>=B0[1]);if(a&&b)O.monotone++;if(A||B)O.backup++;if(!(a&&b)&&!A&&!B)O.neither++;let ca=F[0].has(key(...A0)),cb=F[1].has(key(...B0));if(ca||cb)O.oneBlocked++;if(ca&&cb){O.bothBlocked++;continue}if(!ca)put(0,A0);else put(1,B0)}
if(O.paid===d.E.length&&fullBody(P).size+K[0].S.size+K[1].S.size<P.length)throw Error("count");return O}

function roleArcs(P,r){let idx=P.map((_,i)=>i).sort((i,j)=>P[i][r]-P[j][r]),Q=idx.map(i=>[P[i][r],P[i][(r+1)%3],P[i][(r+2)%3]]);return arcs(Q).map(([i,j])=>[idx[i],idx[j]])}
function test(P){let F=[0,1,2].map(r=>roleArcs(P,r)),E=P.map(v=>{let A=F.map((R,r)=>R.map(([i,j],k)=>v[r]<=P[i][r]&&v[(r+1)%3]>=P[j][(r+1)%3]?k:-1).filter(k=>k>=0));return A[0].flatMap(x=>A[1].flatMap(y=>A[2].map(z=>x+','+y+','+z)))});
 let M=new Map;function dfs(i,S){for(let k of E[i]){if(S.has(k))continue;S.add(k);if(!M.has(k)||dfs(M.get(k),S)){M.set(k,i);return true}}return false}for(let i=0;i<P.length;i++){if(!dfs(i,new Set))return {P,F,E,M:[...M],i}}return null}

function compatible(P,F,k){let lower=[0,1,2].map(r=>P[F[(r+2)%3][k[(r+2)%3]][1]][r]),upper=[0,1,2].map(r=>P[F[r][k[r]][0]][r]);return{ok:lower.every((x,r)=>x<=upper[r])&&lower.reduce((a,b)=>a+b,0)<=0&&upper.reduce((a,b)=>a+b,0)>=0,lower,upper}}
function rankRole(P,r,sflag){let idx=P.map((_,i)=>i).sort((i,j)=>P[i][r]-P[j][r]),Q=idx.map(i=>[P[i][r],P[i][(r+1)%3],P[i][(r+2)%3]]),s=sflag?starts(Q):layer(Q),A=[];for(let i=0;i<P.length;i++)A[idx[i]]=s[i];return A}

function endpointCheck(P){let F=[0,1,2].map(r=>roleArcs(P,r)),M=[],E=[],free=[],otherDelta=[],V=0,D=[];
 function vol(P){let F=[0,1,2].map(r=>roleArcs(P,r)),N=0;for(let i=0;i<F[0].length;i++)for(let j=0;j<F[1].length;j++)for(let k=0;k<F[2].length;k++)if(compatible(P,F,[i,j,k]).ok)N++;return N}
 V=vol(P);for(let r=0;r<3;r++){let t=(r+1)%3,u=(r+2)%3,A=P.map((_,i)=>i).filter(i=>!P.some(z=>z[r]>P[i][r]&&z[t]<P[i][t]));M.push(A);if(!A.every(i=>F[r].some(([p,q])=>p===i&&q===i))||F[r].some(([p,q])=>p===q&&!A.includes(p)))throw Error("loop identity");
 let G=new Set(F[t].map(z=>z[0])),H=new Set(F[u].map(z=>z[1]));E.push(A.filter(i=>G.has(i)||H.has(i)));let C=[];for(let i of A){let x=P[i],good=[];if(P.some(z=>z[t]<x[t]&&z[u]<x[u])||P.some(z=>z[u]>x[u]&&z[r]>x[r]))throw Error("min/max");
 for(let g=0;g<F[t].length;g++)for(let h=0;h<F[u].length;h++){let[p,q]=F[t][g],[s,z]=F[u][h],ug=P[p][t],vg=P[q][u],uh=P[s][u],vh=P[z][r];if(vg>uh)continue;let a=Math.max(vh,-ug-uh),c=Math.min(ug,-vh-vg);if(a>x[r]||c<x[t])continue;if(!P.some(y=>y[r]<x[r]&&y[t]>x[t]&&y[r]>=a&&y[t]<=c))good.push([g,h])}
 if((G.has(i)||H.has(i))&&!good.length)throw Error("insertion criterion");if(good.length)C.push({i,good});
 let Q=P.filter((_,j)=>i!==j);for(let k of [t,u]){let idx=P.map((_,j)=>j).filter(j=>j!==i),old=F[k].map(String).sort(),next=roleArcs(Q,k).map(([a,b])=>[idx[a],idx[b]].join(",")).sort(),same=JSON.stringify(old)===JSON.stringify(next);if((k===t?!G.has(i):!H.has(i))!==same)throw Error("endpoint sensitivity");otherDelta.push({r:i,role:k,same})}
 if(!D.some(z=>z[0]===i))D.push([i,V-vol(Q)]);}
 free.push(C)}
 return{P,F,M,E,free,otherDelta,V,D}}
let controls={"six":[[173,197,-370],[230,119,-349],[398,50,-448],[495,604,-1099],[693,528,-1221],[729,375,-1104]],"ten":[[29,337,-366],[87,656,-743],[166,241,-407],[206,108,-314],[310,12,-322],[500,474,-974],[514,658,-1172],[542,349,-891],[712,379,-1091],[755,138,-893]],"noFree":[[32,256,-288],[115,563,-678],[144,356,-500],[228,147,-375],[319,163,-482],[415,508,-923],[493,453,-946],[570,269,-839],[601,334,-935],[607,405,-1012],[616,726,-1342],[639,663,-1302],[698,228,-926],[709,82,-791],[752,261,-1013],[768,67,-835]],"allZero":[[62,252,-314],[127,492,-619],[152,202,-354],[191,314,-505],[258,482,-740],[285,605,-890],[380,463,-843],[404,109,-513],[489,582,-1071],[580,380,-960],[614,698,-1312],[698,477,-1175],[788,844,-1632],[847,766,-1613],[883,28,-911]]};let out={};for(let[k,P]of Object.entries(controls))out[k]=endpointCheck(P);
if(out.six.E.some(A=>A.length)||out.ten.E.some(A=>A.length)||out.noFree.free.some(A=>A.length)||out.allZero.D.some(z=>z[1]!==0))throw Error("negative");
let O={stocks:0,roots:0,extremeRoots:0,endpointCandidates:0,freeCandidates:0,positiveExtreme:0,sameOther:0,changedOther:0};
for(let t=0;t<1500;t++){let P=triSample(2+R(15));if(new Set(P.map(z=>z[2])).size!==P.length)continue;let z=endpointCheck(P);O.stocks++;O.roots+=P.length;O.extremeRoots+=z.M.flat().length;O.endpointCandidates+=z.E.flat().length;O.freeCandidates+=z.free.flat().length;O.positiveExtreme+=z.D.filter(v=>v[1]>0).length;O.sameOther+=z.otherDelta.filter(v=>v.same).length;O.changedOther+=z.otherDelta.filter(v=>!v.same).length;}
console.log(JSON.stringify({O,out}))
