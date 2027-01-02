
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

function compressed(P,d){let ax=P[d.x][0],cy=P[d.y][1],df=-ax-cy,low=df>=Math.max(...d.B.map(i=>P[i][2])),M=new Map;
for(let z of d.dups){let di=P[z.i][2],dj=P[z.j][2],a=Math.min(ax,-cy-dj),c=Math.max(cy,-ax-di),v=-a-c,W=ranks(P,-1,i=>P[i][1]>=c)[z.j],H=ranks(P,1,i=>P[i][0]<=a)[z.i],k=low?H:W;if(!M.has(k))M.set(k,[]);M.get(k).push({...z,W,H,a,c,v})}let G=new Set,paid=[];for(let[k,L]of M){L.sort((u,v)=>low?u.i-v.i:u.j-v.j);let m=L.length,tail=L[m-1];for(let l=0;l<m;l++){let z=L[l],u=low?m-l:z.W,v=low?z.H:m-l;if(low){if(z.W<z.p-tail.p+1||z.p-tail.p+1<m-l)throw Error("p bound")}else if(z.H<z.q-tail.q+1||z.q-tail.q+1<m-l)throw Error("q bound");if(u>z.W||v>z.H||G.has(key(u,v)))throw Error("compressed");G.add(key(u,v));paid.push({...z,u,v})}}
return {low,paid}}
let O={trials:0,sole:0,separated:0,withATail:0,incompleteCross:0,lowCase:0,highCase:0,groupsMulti:0,roots:0,duplicatePayments:0,compressedCoordinateReduced:0,actualKfCutChecks:0,known5Witness:0,volume:0};let bank=[[[0,-1000,1000],[10,-2010,2000],[1600,-3100,1500],[100,-600,500],[1500,-1500,0]].sort((a,b)=>a[0]-b[0])];
for(let t=0;t<200000&&O.separated<3000;t++){let P=t<bank.length?bank[t]:sample(3+R(14));O.trials++;if(new Set(P.map(x=>x[2])).size<P.length)continue;let d=data(P);if(!d)continue;O.sole++;if(!(Math.min(...d.A.map(i=>P[i][2]))>Math.max(...d.B.map(i=>P[i][2]))))continue;let W=fullBody(P),K=cutBody(P,P[d.x][0],P[d.y][1]),z=compressed(P,d),S=new Set;O.actualKfCutChecks+=K.tests;for(let a of z.paid){let k=key(a.u,a.v);if(!K.S.has(k)||S.has(k)||!K.S.has(key(a.W,a.H)))throw Error("actual paid membership");S.add(k);if(z.low?a.u<a.W:a.v<a.H)O.compressedCoordinateReduced++}
if(t===0){if(d.dups.length!==1||K.S.has("2,2")||S.size!==1||!S.has(z.low?"1,2":"2,1"))throw Error("known 5-point correction");O.known5Witness++}
O.separated++;O.duplicatePayments+=S.size;O.roots+=P.length;O.volume+=W.size+K.S.size;if(z.low)O.lowCase++;else O.highCase++;if(d.x!==d.A.at(-1))O.withATail++;if(d.A.some(i=>d.B.some(j=>!(i<j&&P[i][1]<P[j][1]))))O.incompleteCross++;if(new Set(z.paid.map(a=>z.low?a.H:a.W)).size<z.paid.length)O.groupsMulti++;if(W.size+K.S.size<P.length||W.size< P.length-d.dups.length)throw Error("count")}
nodeOutput=JSON.stringify(O)

console.log(nodeOutput);
