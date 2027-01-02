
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
let O={trials:0,sole:0,closed:0,closedCrossNoncomplete:0,mixedControls:0,closedDupCount:0,adaptiveMembers:0,geometryChecks:0,fullCodeDistinct:0,volume:0,roots:0,scopeOnly:false};for(let t=0;t<200000&&O.closed<1000;t++){let P=sample(3+R(11));O.trials++;if(new Set(P.map(x=>x[2])).size<P.length)continue;let d=data(P);if(!d)continue;O.sole++;let scope=Math.min(...d.A.map(i=>P[i][2]))>Math.max(...d.B.map(i=>P[i][2]))&&d.x===d.A.at(-1);if(!scope&&O.mixedControls>=500)continue;if(!scope)O.mixedControls++;let D=fullBody(P),ax=P[d.x][0],cy=P[d.y][1],df=-ax-cy,K=cutBody(P,ax,cy),M=new Set;O.geometryChecks+=K.tests;
for(let i=0;i<P.length;i++){let k=key(d.p[i],d.q[i]);if(!D.has(k))throw Error("pair code not in full body")}
for(let z of d.dups){let di=P[z.i][2],dj=P[z.j][2],a=Math.min(ax,-cy-dj),c=Math.max(cy,-ax-di),v=-a-c,W=ranks(P,-1,i=>P[i][1]>=c)[z.j],H=ranks(P,1,i=>P[i][0]<=a)[z.i],k=key(W,H);if(!(W>0&&H>0&&dj<=v&&v<=di&&K.S.has(k)))throw Error("adaptive membership");O.adaptiveMembers++;if(scope&&M.has(k))throw Error("closed injection");M.add(k)}
if(scope){O.closed++;O.closedDupCount+=d.dups.length;O.fullCodeDistinct+=new Set(d.p.map((p,i)=>key(p,d.q[i]))).size;O.volume+=D.size+K.S.size;O.roots+=P.length;if(d.A.some(i=>d.B.some(j=>!(i<j&&P[i][1]<P[j][1]))))O.closedCrossNoncomplete++;if(D.size+K.S.size<P.length)throw Error("closed volume")}
}
nodeOutput=JSON.stringify(O)

console.log(nodeOutput);
