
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

function roleArcs(P,r){let idx=P.map((_,i)=>i).sort((i,j)=>P[i][r]-P[j][r]),Q=idx.map(i=>[P[i][r],P[i][(r+1)%3],P[i][(r+2)%3]]);return arcs(Q).map(([i,j])=>({u:Q[i][0],v:Q[j][1]}))}
function L(P,r,x){return height(P.filter(z=>z[r]>=x[r]&&z[(r+1)%3]<=x[(r+1)%3]),r)}
function triples(F){let N=0;for(let a of F[0])for(let b of F[1])for(let c of F[2])if(c.v<=a.u&&a.v<=b.u&&b.v<=c.u&&a.v+b.v+c.v<=0&&a.u+b.u+c.u>=0)N++;return N}
function cuts(P){let C=new Set;for(let u of P)for(let v of P){C.add(key(u[0],v[1]));C.add(key(u[0],-u[0]-v[2]));C.add(key(-u[1]-v[2],u[1]))}return [...C].map(s=>{let[a,c]=s.split(",").map(Number);return [a,c,-a-c]})}
function direct(S,C){let M=new Map;for(let x of C){let l=S.map((P,r)=>L(P,r,x));for(let i=1;i<=l[1];i++)for(let j=1;j<=l[2];j++){let q=key(i,j);M.set(q,Math.max(M.get(q)||0,l[0]))}}return Array.from(M.values()).reduce((a,b)=>a+b,0)}
function sumPair(S,F,r,Snew=null){let t=0,N=0,loss=0,maxLoss=0,caseCount=[0,0,0],positive=0;
 for(let g of F[(r+1)%3])for(let h of F[(r+2)%3]){if(g.v>h.u)continue;N++;let a=Math.max(h.v,-g.u-h.u),c=Math.min(g.u,-h.v-g.v),d=-a-c,x=[];x[r]=a;x[(r+1)%3]=c;x[(r+2)%3]=d;let p=h.v+g.u,mode=p< -h.u?0:p> -g.v?2:1;caseCount[mode]++;if(x[(r+1)%3]>g.u||x[(r+2)%3]<g.v||x[(r+2)%3]>h.u||x[r]<h.v||x.reduce((u,v)=>u+v,0)!==0)throw Error("cut");
 let q=L(S[r],r,x);if(q!==F[r].filter(f=>x[r]<=f.u&&x[(r+1)%3]>=f.v).length)throw Error("arc");
 t+=q;if(Snew){let e=q-L(Snew,r,x);if(e<0)throw Error("negative");loss+=e;if(e)positive++;maxLoss=Math.max(maxLoss,e)}
 }return{t,N,loss,maxLoss,caseCount,positive}}
let O={stocks:0,roots:0,single:0,subset:0,states:0,tripleCounts:0,arrangementCuts:0,canonicalPairs:0,caseCount:[0,0,0],positiveSingle:0,singleFlux:0,subsetFlux:0,zeroSingle:0,zeroSubset:0,multiMax:0};
for(let q=0;q<500;q++){let P=triSample(2+R(14));if(new Set(P.map(z=>z[2])).size!==P.length)continue;O.stocks++;O.roots+=P.length;let C=cuts(P),drop=R(P.length),B=P.filter((_,i)=>i!==drop),U=P.filter(()=>R(2));for(let mode=0;mode<2;mode++){
 let Q=mode?U:B,S=[P,P,P],F=S.map((P,r)=>roleArcs(P,r)),old=triples(F),v0=old,loss=0;if(old!==direct(S,C))throw Error("first");
 O.states++;O.tripleCounts++;O.arrangementCuts+=C.length;
 for(let r=0;r<3;r++){let z=sumPair(S,F,r,Q);if(z.t!==old)throw Error("canonical");if(!mode&&z.maxLoss>1)throw Error("single nonbinary");O.canonicalPairs+=z.N;for(let i=0;i<3;i++)O.caseCount[i]+=z.caseCount[i];if(!mode)O.positiveSingle+=z.positive;else O.multiMax=Math.max(O.multiMax,z.maxLoss);
 S[r]=Q;F[r]=roleArcs(Q,r);let next=triples(F);if(next!==direct(S,C)||old-next!==z.loss)throw Error("stage");loss+=z.loss;old=next;O.states++;O.tripleCounts++;O.arrangementCuts+=C.length}
 if(loss!==v0-old)throw Error("sum");if(mode){O.subset++;O.subsetFlux+=loss;if(!loss)O.zeroSubset++;}else{O.single++;O.singleFlux+=loss;if(!loss)O.zeroSingle++}
}}
console.log(JSON.stringify(O))
