console.log(JSON.stringify((function(){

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

let seed=897;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function J(G){let N=0;for(let a of G[0])for(let b of G[1])for(let c of G[2])if(c.v<=a.u&&a.v<=b.u&&b.v<=c.u&&(a.U&b.U&c.U)&&(a.L&b.L&c.L))N++;return N}
function obj(P,r,i,j){let u=P[i][r],v=P[j][(r+1)%3],U=0,L=0;for(let k=0;k<P.length;k++){if(P[k][r]<=u)U|=1<<k;if(P[k][(r+1)%3]>=v)L|=1<<k}return{u,v,U,L,i,j}}
function lower(P,F){let G=F.map(A=>A.slice()),steps=0;for(let r=0;r<3;r++){let A=G[r];while(true){let moves=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let a=A[i],b=A[j];if((a.u-b.u)*(a.v-b.v)>=0)continue;let s=a.i,t=b.i,x=a.j,y=b.j;if(P[s][r]<=P[y][r]&&P[s][(r+1)%3]<=P[y][(r+1)%3]&&P[t][r]<=P[x][r]&&P[t][(r+1)%3]<=P[x][(r+1)%3])moves.push([i,j])}if(!moves.length)break;let[i,j]=moves[R(moves.length)],a=A[i],b=A[j];A[i]=obj(P,r,a.i,b.j);A[j]=obj(P,r,b.i,a.j);steps++;}}return {G,steps}}
function sample(n){let x=0,y=0,A=Array.from({length:n},()=>x+=1+R(100)),C=Array.from({length:n},()=>y+=1+R(100));for(let i=n-1;i>0;i--){let j=R(i+1);[C[i],C[j]]=[C[j],C[i]]}let P0=A.map((a,i)=>[a,C[i],-a-C[i]]);if(new Set(P0.map(z=>z[2])).size<n)return null;let P=P0.map(z=>z.slice());for(let r=0;r<3;r++){let idx=P0.map((_,i)=>i).sort((i,j)=>P0[i][r]-P0[j][r]);for(let i=0;i<n;i++)P[idx[i]][r]=i;}return{P,P0}}
let O={n:0,changed:0,steps:0,minExcess:Infinity,F:null,fail:0};for(let t=0;t<30000;t++){let n=6+R(20),w=sample(n);if(!w)continue;let {P,P0}=w,F=[0,1,2].map(r=>arc(P,r)),z=lower(P,F),v=J(z.G);O.n++;O.steps+=z.steps;if(z.steps)O.changed++;if(v-n<O.minExcess){O.minExcess=v-n;O.F={P,P0,F,G:z.G,J:v,original:J(F)}}if(v<n){O.fail++;break}}return O

})()))
