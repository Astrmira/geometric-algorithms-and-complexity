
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

function colors(P,F,r){let n=P.length,A=P.map(v=>{let t=(r+1)%3,u=(r+2)%3,A=[];for(let i=0;i<F[t].length;i++)for(let j=0;j<F[u].length;j++){let [p,q]=F[t][i],[s,z]=F[u][j],ug=P[p][t],vg=P[q][u],uh=P[s][u],vh=P[z][r];if(vg>uh)continue;let a=Math.max(vh,-ug-uh),c=Math.min(ug,-vh-vg);if(v[r]>=a&&v[t]<=c)A.push(key(i,j))}return A}),G=P.map((v,i)=>P.map((w,j)=>i!==j&&(v[r]-w[r])*(v[(r+1)%3]-w[(r+1)%3])<0));
 let M=Array(n).fill(null),nodes=0,timeout=false;
 function dfs(k){if(k===n)return true;if(++nodes>200000){timeout=true;return false}
 let best=-1,L=null;for(let i=0;i<n;i++)if(M[i]===null){let S=A[i].filter(c=>!M.some((v,j)=>v===c&&G[i][j]));if(!S.length)return false;if(best<0||S.length<L.length){best=i;L=S}}
 for(let c of L){M[best]=c;if(dfs(k+1))return true;M[best]=null;if(timeout)return false}return false}
 let ok=dfs(0);return{ok,timeout,A,M,nodes}}

function matrix(A,n){let M=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let[i,j]of A)M[i+1][j+1]=1;for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)M[i][j]+=M[i-1][j]+M[i][j-1]-M[i-1][j-1];return M}
function dominates(A,B,n){let X=matrix(A,n),Y=matrix(B,n);return X.every((z,i)=>z.every((v,j)=>v>=Y[i][j]))}
function complete(A,n){let p=Array(2*n).fill(-1),S=new Set;for(let[i,j]of A){p[i]=j;S.add(j)}let k=0;for(let i=0;i<n;i++)if(p[i]<0)p[i]=n+k++;let q=0;for(let j=0;j<n;j++)if(!S.has(j))p[n+q++]=j;if(k!==q)throw Error("padding");for(let i=k;i<n;i++)p[n+i]=n+i;return p}
function project(p,n){return p.slice(0,n).map((j,i)=>[i,j]).filter(z=>z[1]<n)}
function getPath(A,B,n,callback=()=>{}){let a=complete(A,n),b=complete(B,n),target=a.map((v,i)=>[i,v]);if(!dominates(A,B,n)||!dominates(target,b.map((v,i)=>[i,v]),2*n))throw Error("dominance");let types=[0,0,0,0],steps=0;while(b.some((v,i)=>v!==a[i])){let i=b.findIndex((v,j)=>v!==a[j]),lo=a[i],hi=b[i],k=b.findIndex((v,j)=>j>i&&v>=lo&&v<hi);if(!(lo<hi&&k>i))throw Error("Bruhat step");let old=project(b,n);[b[i],b[k]]=[b[k],b[i]];let newer=project(b,n),M=new Set(old.map(String)),N=new Set(newer.map(String)),rem=old.filter(v=>!N.has(String(v))),add=newer.filter(v=>!M.has(String(v)));if(!dominates(target,b.map((v,i)=>[i,v]),2*n)||!dominates(newer,old,n))throw Error("intermediate");
 let type=rem.length===0?(add.length===0?0:1):rem.length===1?2:3;if(type===0&&add.length!==0||type===1&&add.length!==1||type===2&&(add.length!==1||add[0][0]>rem[0][0]||add[0][1]>rem[0][1])||type===3&&(add.length!==2||!(add.some(v=>v[0]===Math.min(...rem.map(x=>x[0]))&&v[1]===Math.min(...rem.map(x=>x[1]))))))throw Error("projection type");
 callback(old,newer,rem,add,type);types[type]++;steps++}
 return{types,steps}}
let O={rookPairs:0,rookDominance:0,rookSteps:0,rookTypes:[0,0,0,0],stocks:0,initialCovers:0,roots:0,roleSteps:0,roleTypes:[0,0,0,0],fixedOppositePairs:0,swapsDirect:0,swapsTail:0,swapsOne:0,coverChecks:0,dominanceChecks:0,invisibleOld:0};
function enumerate(n){let A=[];function rec(i,S,v){if(i===n){A.push(v.slice());return}rec(i+1,S,v);for(let j=0;j<n;j++)if(!S.has(j)){S.add(j);v.push([i,j]);rec(i+1,S,v);v.pop();S.delete(j)}}rec(0,new Set,[]);return A}
for(let n=1;n<=4;n++){let A=enumerate(n);for(let x of A)for(let y of A){O.rookPairs++;if(!dominates(x,y,n))continue;O.rookDominance++;let z=getPath(x,y,n);O.rookSteps+=z.steps;for(let i=0;i<4;i++)O.rookTypes[i]+=z.types[i]}}
function data(P,B,t){let I=P.map((_,i)=>i).sort((i,j)=>P[j][t]-P[i][t]),J=P.map((_,i)=>i).sort((i,j)=>P[i][(t+1)%3]-P[j][(t+1)%3]),A=roleArcs(P,t).map(([i,j])=>[I.indexOf(i),J.indexOf(j)]),D=B.map(i=>P[i]),G=roleArcs(D,t).map(([i,j])=>[I.indexOf(B[i]),J.indexOf(B[j])]);return {I,J,A,G}}
function transport(P,B,r){let t=(r+1)%3,u=(r+2)%3,n=P.length,D=B.map(i=>P[i]),F=[0,1,2].map(k=>roleArcs(D,k)),color=colors(D,F,r);if(!color.ok)throw Error("initial cover");O.initialCovers++;O.roots+=B.length;let K={[t]:data(P,B,t),[u]:data(P,B,u)},M=new Map;
 function name(g,h){return g.join(",")+";"+h.join(",")}
 function val(f,k){let z=K[k];return {u:P[z.I[f[0]]][k],v:P[z.J[f[1]]][(k+1)%3]}}
 function bucket(g,h){let G=val(g,t),H=val(h,u);if(G.v>H.u)return null;return {a:Math.max(H.v,-G.u-H.u),c:Math.min(G.u,-H.v-G.v)}}
 function fits(X,g,h){if(!X.length)return true;let z=bucket(g,h);if(!z)return false;for(let i=0;i<X.length;i++){let p=P[X[i]];if(p[r]<z.a||p[t]>z.c)return false;if(i){let q=P[X[i-1]];if(q[r]>=p[r]||q[t]>=p[t])return false}}return true}
 for(let i=0;i<B.length;i++){let[g,h]=color.M[i].split(",").map(Number),k=name(K[t].G[g],K[u].G[h]);if(!M.has(k))M.set(k,[]);M.get(k).push(B[i])}
 for(let X of M.values())X.sort((i,j)=>P[i][r]-P[j][r]);let cur={[t]:K[t].G,[u]:K[u].G};
 function verify(){let seen=new Set;for(let g of cur[t])for(let h of cur[u]){let X=M.get(name(g,h))||[];if(!fits(X,g,h))throw Error("fit");for(let i of X){if(seen.has(i))throw Error("duplicate");seen.add(i)}}if(seen.size!==B.length||B.some(i=>!seen.has(i)))throw Error("cover lost");O.coverChecks++}
 verify();
 for(let k of [t,u]){
  let other=k===t?u:t,trip=(a,b)=>k===t?[a,b]:[b,a];
  let U=getPath(K[k].A,cur[k],n,(old,now,rem,add,type)=>{
   if(type===2){for(let b of cur[other]){let oldK=name(...trip(rem[0],b)),newK=name(...trip(add[0],b)),X=M.get(oldK)||[];let R=bucket(...trip(rem[0],b)),S=bucket(...trip(add[0],b));if(R){if(!S||S.a>R.a||S.c<R.c)throw Error('dominating expansion');O.dominanceChecks++;}else O.invisibleOld++;if(M.has(newK))throw Error("new name");M.delete(oldK);if(X.length)M.set(newK,X);if(!fits(X,...trip(add[0],b)))throw Error("expansion");O.fixedOppositePairs++}}
   if(type===3){let loose=add.find(v=>v[0]===Math.min(...add.map(x=>x[0]))),tight=add.find(v=>v!==loose);
    for(let b of cur[other]){O.fixedOppositePairs++;let RR=rem.map(g=>bucket(...trip(g,b))).filter(Boolean),SS=[loose,tight].map(g=>bucket(...trip(g,b))).filter(Boolean),dom=(a,b)=>a.a<=b.a&&a.c>=b.c;if(RR.length>SS.length)throw Error('bucket count');if(RR.length===2&&!(dom(SS[0],RR[0])&&dom(SS[1],RR[1])||dom(SS[0],RR[1])&&dom(SS[1],RR[0])))throw Error('two-bucket domination');if(RR.length===1&&!dom(SS[0],RR[0]))throw Error('one-bucket domination');O.dominanceChecks+=RR.length;O.invisibleOld+=2-RR.length;let X=M.get(name(...trip(rem[0],b)))||[],Y=M.get(name(...trip(rem[1],b)))||[],A=null,B=null;M.delete(name(...trip(rem[0],b)));M.delete(name(...trip(rem[1],b)));
     if(!X.length||!Y.length){A=X.length?X:Y;B=[];O.swapsOne++}
     else if(fits(X,...trip(loose,b))&&fits(Y,...trip(tight,b))){A=X;B=Y;O.swapsDirect++}
     else if(fits(Y,...trip(loose,b))&&fits(X,...trip(tight,b))){A=Y;B=X;O.swapsDirect++}
     else{outer:for(let i=0;i<=X.length;i++)for(let j=0;j<=Y.length;j++){let U0=X.slice(0,i).concat(Y.slice(j)),V0=Y.slice(0,j).concat(X.slice(i));if(fits(U0,...trip(loose,b))&&fits(V0,...trip(tight,b))){A=U0;B=V0;break outer}if(fits(V0,...trip(loose,b))&&fits(U0,...trip(tight,b))){A=V0;B=U0;break outer}}if(A===null)throw Error("uncross");O.swapsTail++}
     if(!fits(A,...trip(loose,b))||!fits(B,...trip(tight,b)))throw Error("result");if(A.length)M.set(name(...trip(loose,b)),A);if(B.length)M.set(name(...trip(tight,b)),B)
    }}
   cur[k]=now;verify();
  });O.roleSteps+=U.steps;for(let i=0;i<4;i++)O.roleTypes[i]+=U.types[i];
 }
}
for(let z=0;z<850;z++){let P=triSample(3+R(12));if(new Set(P.map(v=>v[2])).size!==P.length)continue;let B=P.map((_,i)=>i).filter(()=>R(3)!==0);if(!B.length)continue;O.stocks++;for(let r=0;r<3;r++)transport(P,B,r)}
console.log(JSON.stringify(O))
