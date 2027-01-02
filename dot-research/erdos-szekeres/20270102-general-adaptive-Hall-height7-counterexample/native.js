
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

function match(lists){let M=new Map;function dfs(i,S){for(let z of lists[i])if(!S.has(z)){S.add(z);if(!M.has(z)||dfs(M.get(z),S)){M.set(z,i);return true}}return false}for(let i=0;i<lists.length;i++)if(!dfs(i,new Set))return {ok:false,i,M};return{ok:true,M}}

function payAll(P,E){let non=E.filter(([i,j])=>i!==j),p=ranks(P,-1,()=>true),q=ranks(P,1,()=>true),G=new Map;for(let i=0;i<P.length;i++){let k=key(p[i],q[i]),L=G.get(k)||[];L.push(i);G.set(k,L)}
let lists=[],all=[],opts=[],groups=[];for(let[k,C]of G){if(C.length<2)continue;let L=new Set,A=new Set,Q=[];for(let ii=0;ii<C.length;ii++)for(let jj=ii+1;jj<C.length;jj++){let i=C[ii],j=C[jj];for(let t=0;t<non.length;t++){let[x,y]=non[t],ax=P[x][0],cy=P[y][1];if(P[i][0]>ax||P[j][1]<cy)continue;let a=Math.min(ax,-cy-P[j][2]),c=Math.max(cy,-ax-P[i][2]),W=ranks(P,-1,l=>P[l][1]>=c)[j],H=ranks(P,1,l=>P[l][0]<=a)[i];if(W<1||H<1)throw Error("invalid");L.add(t+":"+key(W,H));for(let u=1;u<=W;u++)for(let v=1;v<=H;v++)A.add(t+":"+key(u,v));Q.push({i,j,t,W,H,a,c})}}for(let m=1;m<C.length;m++){lists.push([...L]);all.push([...A]);opts.push(Q);groups.push(C)}}
let m=match(lists),n=match(all);return {groups,opts,m:m.ok,n:n.ok,non,code:[...G],lists}}

let P=[[53,253,-306],[92,80,-172],[123,146,-269],[200,534,-734],[216,427,-643],[307,328,-635],[376,57,-433],[474,669,-1143],[541,584,-1125],[555,522,-1077],[621,494,-1115],[713,897,-1610],[777,515,-1292],[862,48,-910],[870,164,-1034],[966,134,-1100],[1027,464,-1491],[1099,839,-1938],[1123,758,-1881],[1129,801,-1930],[1179,37,-1216]];

let h=layer(P),E=arcs(P),r=payAll(P,E),D=fullBody(P),K=r.non.map(([x,y])=>cutBody(P,P[x][0],P[y][1]).S),L=r.opts.map(Q=>[...new Set(Q.flatMap(z=>Array.from({length:z.W},(_,i)=>Array.from({length:z.H},(_,j)=>z.t+":"+(i+1)+","+(j+1))).flat()))]);let wit;for(let m=1;m<1<<L.length;m++){let I=L.map((_,i)=>i).filter(i=>m>>i&1),V=new Set(I.flatMap(i=>L[i]));if(V.size<I.length&&(!wit||I.length<wit.indices.length))wit={indices:I,slots:[...V]}}if(new Set(P.map(z=>z[2])).size!==P.length||new Set(P.map(z=>z[0])).size!==P.length||new Set(P.map(z=>z[1])).size!==P.length||r.n||!wit)throw Error("fail expected");for(let Q of r.opts)for(let z of Q)if(!K[z.t].has(key(z.W,z.H)))throw Error(" membership");
function vol(P){let S=new Map,seen=new Set;function one(a,c){let k=key(a,c);if(seen.has(k))return;seen.add(k);let d=-a-c,p=height(P.filter(w=>w[0]>=a&&w[1]<=c),0),q=height(P.filter(w=>w[1]>=c&&w[2]<=d),1),r=height(P.filter(w=>w[2]>=d&&w[0]<=a),2);for(let i=1;i<=q;i++)for(let j=1;j<=r;j++){let k=key(i,j);S.set(k,Math.max(S.get(k)||0,p))}}
for(let u of P)for(let v of P){one(u[0],v[1]);one(u[0],-u[0]-v[2]);one(-u[1]-v[2],u[1])}return {V:[...S.values()].reduce((a,b)=>a+b,0),cuts:seen.size}}
let V=vol(P);if(V.V!==D.size+K.reduce((a,b)=>a+b.size,0))throw Error("volume formula");
nodeOutput=JSON.stringify({P,h,E,non:r.non,equalCodes:r.code,groups:r.groups,opts:r.opts,fullLists:L,witness:wit,distinctCodes:r.code.length,D12:D.size,unusedD:D.size-r.code.length,Ksizes:K.map(S=>S.size),actualV:V.V,planeCuts:V.cuts})

console.log(nodeOutput);
