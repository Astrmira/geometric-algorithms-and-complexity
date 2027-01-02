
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
let O={valid:0,g3Cross:0,g3CrossFull:0,g3CrossFullNonzero:0,aligned:0,totalDebts:0,low:0,neutral:0,high:0,cuts:0,rankTypes:{},heights:{},crossTriple:0};for(let t=0;t<120000&&O.g3Cross<3500;t++){let P=triSample(4+R(15));if(new Set(P.map(z=>z[2])).size<P.length)continue;let h=layer(P),g=Math.max(...h);if(g<3)continue;let s=starts(P),E=arcs(P).filter(([i,j])=>i!==j);if(!E.length)continue;let d=debts(P);O.valid++;O.totalDebts+=d.E.length;O.heights[g]=(O.heights[g]||0)+1;let cross=g===3&&E.length===2&&E.some(([i,j])=>s[i]===3&&h[j]===2),paid=0;
for(let[x,y]of E){let k=s[x],l=h[y],X=z=>s[z]===k&&h[z]===l-1,Y=z=>s[z]===k-1&&h[z]===l,ax=P[x][0],cy=P[y][1],df=-ax-cy,pX=ranks(P,-1,X),qL=ranks(P,1,z=>P[z][0]<=ax),pU=ranks(P,-1,z=>P[z][1]>=cy),qY=ranks(P,1,Y),D=new Set,Aseen=new Set,Bseen=new Set,group=d.E.filter(([i,j])=>X(i)&&Y(j));if(!group.length)continue;let K=cutBody(P,ax,cy);O.cuts+=K.tests;
for(let[i,j]of group){if(P[i][0]>ax||P[j][1]<cy)throw Error("extrema");let di=P[i][2],dj=P[j][2],a=Math.min(ax,-cy-dj),c=Math.max(cy,-ax-di),PP=ranks(P,-1,z=>P[z][1]>=c)[j],QQ=ranks(P,1,z=>P[z][0]<=a)[i],A=key(pX[i],qL[i]),B=key(pU[j],qY[j]),type=di<df?0:dj>df?2:1,z=type===0?A:B;if(type!==2){if(pX[i]>PP||qL[i]>QQ||!K.S.has(A)||Aseen.has(A))throw Error("A option");Aseen.add(A)}if(type!==0){if(pU[j]>PP||qY[j]>QQ||!K.S.has(B)||Bseen.has(B))throw Error("B option");Bseen.add(B)}if(type===1&&(pX[i]>pU[j]||qL[i]<qY[j]))throw Error("neutral order");if(D.has(z)||!K.S.has(z))throw Error("payment");D.add(z);paid++;O.aligned++;O[type===0?"low":type===1?"neutral":"high"]++;O.rankTypes[k+","+l]=(O.rankTypes[k+","+l]||0)+1}}
if(cross){O.g3Cross++;for(let k=1;k<d.E.length;k++)if(d.E[k-1][1]===d.E[k][0])O.crossTriple++;if(paid===d.E.length){O.g3CrossFull++;if(paid)O.g3CrossFullNonzero++;let D=fullBody(P),V=D.size;for(let[x,y]of E)V+=cutBody(P,P[x][0],P[y][1]).S.size;if(V<P.length)throw Error("cross full count")}}}
nodeOutput=JSON.stringify(O)

console.log(nodeOutput);
