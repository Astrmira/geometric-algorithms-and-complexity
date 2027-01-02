
function perms(n){let A=[],a=Array.from({length:n},(_,i)=>i);function rec(j){if(j===n){A.push(a.slice());return}for(let i=j;i<n;i++){[a[i],a[j]]=[a[j],a[i]];rec(j+1);[a[i],a[j]]=[a[j],a[i]]}}rec(0);return A}
function lis(a){let T=[];for(let x of a){let j=T.findIndex(v=>v>x);if(j<0)T.push(x);else T[j]=x}return T.length}
function arc(P,r){let n=P.length,I=P.map((_,i)=>i).sort((a,b)=>P[a][r]-P[b][r]),a=I.map(i=>P[i][(r+1)%3]),H=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>lis(a.slice(i).filter(v=>v<j)))),F=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let m=H[i][j+1]-H[i+1][j+1]-H[i][j]+H[i+1][j];if(m){let u=P[I[i]][r],v=j,U=0,L=0;for(let k=0;k<n;k++){if(P[k][r]<=u)U|=1<<k;if(P[k][(r+1)%3]>=v)L|=1<<k}F.push({u,v,U,L,i:I[i],j:P.findIndex(z=>z[(r+1)%3]===j)})}}return F}
function score(c,d){let P=c.map((v,i)=>[i,v,d[i]]),F=[0,1,2].map(r=>arc(P,r));let J=0,V2=0;
for(let a of F[0])for(let b of F[1])for(let c of F[2])if(c.v<=a.u&&a.v<=b.u&&b.v<=c.u){V2++;if((a.U&b.U&c.U)&&(a.L&b.L&c.L))J++}
return {J,V2,allLoop:F.some(A=>A.every(z=>z.i===z.j)),F}}
function pc(c,d){for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)if(c[i]<c[j]&&d[i]<d[j])return false;return true}
const key=(c,d)=>c.join("")+";"+d.join("");
function neigh(c,d){let n=c.length,E=[];for(let i=0;i+1<n;i++)if((c[i]-c[i+1])*(d[i]-d[i+1])<0){let a=c.slice(),b=d.slice();[a[i],a[i+1]]=[a[i+1],a[i]];[b[i],b[i+1]]=[b[i+1],b[i]];E.push(key(a,b))}
 for(let [a,b,flip] of [[c,d,0],[d,c,1]]){let I=Array(n);for(let i=0;i<n;i++)I[a[i]]=i;for(let j=0;j+1<n;j++){let i=I[j],k=I[j+1];if((i-k)*(b[i]-b[k])<0){let x=a.slice();[x[i],x[k]]=[x[k],x[i]];E.push(flip?key(b,x):key(x,b))}}}
 return E}
function solve(n){let A=perms(n),M=new Map,O={n,states:0,minJ:Infinity,allLoop:0,edges:0,barriers:0,maxBarrier:0,F:null};for(let c of A)for(let d of A)if(pc(c,d)){let s=score(c,d);O.states++;O.minJ=Math.min(O.minJ,s.J);if(s.allLoop)O.allLoop++;M.set(key(c,d),{c,d,J:s.J,allLoop:s.allLoop,cost:Infinity})}
 let B=Array.from({length:Math.max(...Array.from(M.values(),z=>z.J))+1},()=>[]);for(let [k,z]of M)if(z.allLoop){z.cost=z.J;B[z.J].push(k)}
 for(let v=0;v<B.length;v++)for(let w=0;w<B[v].length;w++){let k=B[v][w],z=M.get(k);if(z.cost!==v)continue;for(let l of neigh(z.c,z.d)){let y=M.get(l);if(!y)throw Error("neighbor");O.edges++;let c=Math.max(v,y.J);if(c<y.cost){y.cost=c;B[c].push(l)}}}
 for(let z of M.values()){if(z.cost===Infinity)throw Error("disconnected");if(z.cost>z.J){O.barriers++;O.maxBarrier=Math.max(O.maxBarrier,z.cost-z.J);O.F??=z}}return O}

function allowed(P,F,r){let A=F.map(z=>z.i),B=F.map(z=>z.j),out=[],S=new Set,V=[];function dfs(i){if(i===A.length){let G=A.map((a,k)=>{let b=V[k],u=P[a][r],v=P[b][(r+1)%3],U=0,L=0;for(let q=0;q<P.length;q++){if(P[q][r]<=u)U|=1<<q;if(P[q][(r+1)%3]>=v)L|=1<<q}return {u,v,U,L,i:a,j:b}});out.push(G);return}for(let b of B)if(!S.has(b)&&P[A[i]][r]<=P[b][r]&&P[A[i]][(r+1)%3]<=P[b][(r+1)%3]){S.add(b);V.push(b);dfs(i+1);V.pop();S.delete(b)}}dfs(0);return out}
function J(G){let N=0;for(let a of G[0])for(let b of G[1])for(let c of G[2])if(c.v<=a.u&&a.v<=b.u&&b.v<=c.u&&(a.U&b.U&c.U)&&(a.L&b.L&c.L))N++;return N}
let O=[];for(let n=2;n<=6;n++){let A=perms(n),N=0,total=0,min=Infinity,F=null,fail=0;outer:for(let c of A)for(let d of A)if(pc(c,d)){let P=c.map((v,i)=>[i,v,d[i]]),F0=[0,1,2].map(r=>arc(P,r)),G=F0.map((x,r)=>allowed(P,x,r));N++;for(let a of G[0])for(let b of G[1])for(let c of G[2]){total++;let z=J([a,b,c]);if(z<min){min=z;F={P,F:F0,G:[a,b,c],J:z,V:J(F0)}}if(z<n){fail++;break outer}}}O.push({n,N,total,min,fail,F})}console.log(JSON.stringify(O))
