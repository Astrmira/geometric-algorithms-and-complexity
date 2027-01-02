
let seed=0x5acfe31;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
function rank(P,U,V=null){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),x=cross(e,U),y=dot(e,U);if(x===0n)return -1;let a=i,b=j;if(x<0n){x=-x;y=-y;[a,b]=[b,a];e=e.map(z=>-z)}if(V&&cross(e,V)<=0n)continue;E.push([a,b,y,x])}
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});let d=Array(n).fill(0);for(let[i,j]of E)d[j]=Math.max(d[j],d[i]+1);return Math.max(...d)
}
function chi(P){let n=P.length;if(n<=1)return n;P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]);if(e[0]===0n)return -1;E.push([i,j,e[1],e[0]])}E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:0});
 let out=(R)=>{let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let[i,j]of R)for(let k=0;k<=i;k++)if(d[k][i]>=0)d[k][j]=Math.max(d[k][j],d[k][i]+1);return d};let A=out(E),B=out(E.slice().reverse());let best=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)best=Math.max(best,A[i][j]+B[i][j]);return best
}
function control(P,C){
 let r=Array.from({length:4},()=>Array(4).fill(0)),d=Array.from({length:4},()=>Array.from({length:4},()=>Array(4).fill(0))),K=Math.max(...P.map(chi));if(K<1)return null;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){let u=sub(C[j],C[i]);r[i][j]=rank(P[i],u);if(r[i][j]<0)return null;for(let k=0;k<4;k++)if(k!==j&&k!==i){d[i][j][k]=rank(P[i],u,sub(C[k],C[i]));if(d[i][j][k]<0)return null}}
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)K=Math.max(K,r[i][j]+r[j][i]+2);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)K=Math.max(K,d[i][j][k]+d[j][i][k]+d[k][i][j]+3)
 K=Math.max(K,...[0,1,2,3].map(()=>[0,1,2,3].reduce((s,i)=>s+d[i][(i+3)%4][(i+1)%4],4)));
 let N=K-1,ex=Array.from({length:4},()=>Array(4).fill(0)),D=Array.from({length:4},()=>Array.from({length:4},()=>Array(4).fill(0)));
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){ex[i][j]=N-1-r[i][j]-r[j][i];for(let k=0;k<4;k++)if(k!==i&&k!==j)D[i][j][k]=Math.min(N,r[i][j]+r[i][k]-2*d[i][j][k]);}
 let cuts=[],detail=[];
 for(let l=0;l<4;l++){let I=[0,1,2,3].filter(i=>i!==l),s=0,T=[];for(let i of I)for(let j of I)if(i<j)s+=ex[i][j];for(let i of I){let[j,k]=I.filter(x=>x!==i),z=D[i][j][k],q=D[i][j][l]+D[i][l][k];s+=Math.min(z,q);T.push([i,z,q]);}cuts.push(s);detail.push(T)}
 return{K,N,r,d,ex,D,cuts,detail}
}
function randStock(n){
 for(;;){let P=Array.from({length:n},()=>[BigInt(rand(10000)),BigInt(rand(10000))]);let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(P[i][0]===P[j][0])ok=false;for(let k=j+1;k<n;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)ok=false}if(ok)return P;}
}

function lens(m,type="low"){
 let L=2n*BigInt(m),S=10n*(L+1n)**2n,Q=[];
 for(let k=0;k<=m;k++){let x=2n*BigInt(k);Q.push([10n*S*x,S*x-x*(L-x)])}
 for(let k=1;k<m;k++){let x=2n*BigInt(k)-1n;Q.push([10n*S*x,S*x+x*(L-x)])}
 Q.sort((a,b)=>a[0]<b[0]?-1:1);if(type==="P2")Q=Q.map(([x,y])=>[10n*x,10n*y-3n*x]);if(type==="P4")Q=Q.map(([x,y])=>[10n*x,10n*y-21n*x]);return Q;
}
function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)return false;return true}
function family(m){
 let p=2*m-1,A=lens(m),B0=Array.from({length:m},(_,k)=>{let j=BigInt(k+1);return [j,4n*j+j*j]});
 let end=A.at(-1);A=A.map(q=>sub(q,end));let D=A.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,R=100n*D,B;
 do{R++;B=B0.map(([x,y])=>[R*x,R*y]);}while(!gp(A.concat(B)));
 return [[[0n,0n]],lens(p,"P2"),A.concat(B),lens(p,"P4")];
}
function place(P,C){
 let S=P.flat(2).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*S*S,Q=P.flatMap((G,i)=>G.map(([x,y])=>[x+M*C[i][0],y+M*C[i][1]]));
 assert(gp(Q),"full GP");
 let D=Q.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n;
 return Q.map(([x,y])=>[2n*D*x+y,y])
}
function testFam(N){
 let C=[[0n,0n],[1n,0n],[1n,1n],[0n,1n]],stats={cases:0,labels:0,fullChi:0,maxDeficit:0,examples:[]};
 for(let m=2;m<=N;m++){let P=family(m),z=control(P,C),p=2*m-1,Q=place(P,C),h=chi(Q);assert(z.K===4*m+1,"K");assert(h===z.K,"full chi");assert(z.cuts[0]===2*m+1,"cut");assert(P.flat().length===11*m-3);
  let want=[[0,0,0,0],[p,0,p,p],[m,m,0,2*m],[p,p,p,0]];assert(JSON.stringify(z.r)===JSON.stringify(want),"r");
  assert(z.d[1][2][3]===p&&z.d[3][1][2]===p&&z.d[2][0][1]===m&&z.d[2][0][3]===m&&z.d[2][1][3]===0,"d");
  stats.cases++;stats.labels+=Q.length;stats.fullChi++;stats.maxDeficit=Math.max(stats.maxDeficit,z.N-z.cuts[0]);if(m===2||m===N)stats.examples.push({m,n:Q.length,K:z.K,N:z.N,cuts:z.cuts,r:z.r,d:z.d});
 }
 return stats;
}

const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const nb=Array.from({length:4},(_,s)=>[0,1,2,3].filter(t=>t!==s)),edges=pairs.concat(nb.flatMap((J,s)=>J.map(t=>[t,4+s])));
function parity(M){let p=0;for(let i=0;i<edges.length;i++)if(M>>i&1){let[a,b]=edges[i];p^=(1<<a)|(1<<b)}return p}
function forests(){
 let F=[];for(let m=1;m<1<<18;m++)if(parity(m)===15){let par=Array.from({length:8},(_,i)=>i),ok=true;function find(x){while(par[x]!==x)x=par[x];return x}
 for(let i=0;i<18;i++)if(m>>i&1){let[a,b]=edges[i],x=find(a),y=find(b);if(x===y){ok=false;break}par[x]=y}
 if(ok)F.push(Array.from({length:18},(_,i)=>i).filter(i=>m>>i&1));}
 return F.sort((a,b)=>a.length-b.length)
}
function maxChoice(cap,N,construct=true){
 let D=Array(4).fill(0),g=[],odd=[],deg=Array.from({length:4},()=>Array(4).fill(0));
 for(let i=0;i<6;i++){let[a,b]=pairs[i];D[a]+=cap[i];D[b]+=cap[i]}
 for(let s=0;s<4;s++){let J=nb[s],c=cap.slice(6+3*s,9+3*s),sum=c.reduce((a,b)=>a+b,0),d=c.map(x=>Math.min(x,sum-x));g.push(d);if(d.every((x,i)=>x===c[i])&&sum%2)odd.push(s);for(let i=0;i<3;i++)D[J[i]]+=d[i]}
 let slack=D.map(x=>x-N),drop=Array(4).fill(-1),calls=0;
 function rec(k){if(k===odd.length)return true;calls++;let s=odd[k];for(let i=0;i<3;i++){let t=nb[s][i];if(slack[t]>0){slack[t]--;drop[s]=i;if(rec(k+1))return true;drop[s]=-1;slack[t]++;}}return false}
 let ok=slack.every(x=>x>=0)&&rec(0);
 if(!ok||!construct)return{ok,D,odd,drop};
 let tunnels=Array.from({length:4},()=>Array.from({length:4},()=>[]));
 for(let i=0;i<6;i++){let[a,b]=pairs[i];for(let j=0;j<cap[i];j++)tunnels[a][b].push([i]);}
 for(let s=0;s<4;s++){let d=g[s].slice();if(drop[s]>=0)d[drop[s]]--;let J=nb[s];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let x=(d[i]+d[j]-d[3-i-j])/2;assert(Number.isInteger(x)&&x>=0);for(let k=0;k<x;k++)tunnels[J[i]][J[j]].push([6+3*s+i,6+3*s+j]);}}
 let core=pairs.map(([a,b])=>tunnels[a][b].length),C=core.slice(),deg0=Array(4).fill(0);
 for(let i=0;i<6;i++){let[a,b]=pairs[i];deg0[a]+=C[i];deg0[b]+=C[i]}
 while(true){let i=pairs.findIndex(([a,b],i)=>C[i]&&deg0[a]>N&&deg0[b]>N);if(i<0)break;C[i]--;deg0[pairs[i][0]]--;deg0[pairs[i][1]]--;}
 assert(deg0.every(x=>x>=N));let high=deg0.map((d,i)=>d>N?i:-1).filter(i=>i>=0),joins=[];assert(high.length<=1);
 if(high.length){let t=high[0],k=(deg0[t]-N)/2,I=pairs.map(([a,b],i)=>a===t||b===t?i:-1).filter(i=>i>=0);assert(Number.isInteger(k));for(let j=0;j<k;j++){for(let i of I){assert(C[i]>0);C[i]--;}joins.push(I.slice())}}
 for(let [i,j]of [[0,5],[1,4],[2,3]]){assert(C[i]===C[j],"regular opp edges");while(C[i]>0){C[i]--;C[j]--;joins.push([i,j]);}}
 assert(joins.length===N&&C.every(x=>x===0),"join count");let used=Array(18).fill(0),proof=[];
 for(let J of joins){let z=0,E=[];for(let i of J){let[a,b]=pairs[i],path=tunnels[a][b].pop();assert(path);for(let j of path){E.push(j);used[j]++;let[x,y]=edges[j];z^=(1<<x)|(1<<y)}}assert(z===15,"true parity");proof.push(E)}
 assert(used.every((x,i)=>x<=cap[i]),"capacity");return{ok,D,odd,drop,proof}
}
function brutePack(cap,F){let memo=new Map();function dp(c){let key=c.join(","),old=memo.get(key);if(old!==undefined)return old;let b=0;for(let J of F){if(J.every(i=>c[i]>0)){let d=c.slice();for(let i of J)d[i]--;b=Math.max(b,1+dp(d));}}memo.set(key,b);return b}return dp(cap)}
function caps(z){
 let c=pairs.map(([i,j])=>{let[k,l]=[0,1,2,3].filter(x=>x!==i&&x!==j);return z.ex[k][l]});for(let s=0;s<4;s++)for(let t of nb[s]){let [j,k]=[0,1,2,3].filter(x=>x!==s&&x!==t);c.push(z.D[s][j][k]);}
 return c;
}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function ball(n,a){let z=0n;for(let i=0;i<=Math.min(n,a);i++)z+=choose(n,i);return z}
function H(n,a,b,D){let z=0n;for(let t=0;t<=D;t++)z+=choose(D,t)*ball(n-D,Math.min(a-t,b-D+t));return z}
function sumCapacity(z){let N=z.N,V=[];for(let i=0;i<4;i++){let J=[0,1,2,3].filter(j=>j!==i),vals=[];for(let j of J)for(let k of J)if(j<k)vals.push(H(N,z.r[i][j],z.r[i][k],z.D[i][j][k]));V.push(vals.reduce((x,y)=>x<y?x:y));}return {V,sum:V.reduce((a,b)=>a+b,0n),max:1n<<BigInt(N)}}

function lowjoin(L,R){
 let dy=L.at(-1)[1]-R[0][1]+1n;R=R.map(([x,y])=>[x,y+dy]);let Y=R.at(-1)[1]-L[0][1],W=(L.at(-1)[0]-L[0][0])>(R.at(-1)[0]-R[0][0])?L.at(-1)[0]-L[0][0]:R.at(-1)[0]-R[0][0];
 let dx=L.at(-1)[0]-R[0][0]+(Y+1n)*(W+1n)+1n;return L.concat(R.map(([x,y])=>[x+dx,y]))
}
function sharp(a,b){if(!a||!b)return [[0n,0n]];return lowjoin(sharp(a,b-1),sharp(a-1,b))}
function pairFamily(t){
 let a=2*t+2,x=t+1,y=t,L=sharp(x,a),R=sharp(a,y);
 let X=L.at(-1)[1]-L[0][1]+1n,Y=R.at(-1)[0]-R[0][0]+1n;
 L=L.map(([x,y])=>[x*X*10n,y]);R=R.map(([x,y])=>[x,y*Y*10n]);
 let dx=L.at(-1)[0]-R[0][0]+1n;R=R.map(([x,y])=>[x+dx,y]);
 let W=R.at(-1)[0]-L[0][0]+1n,S=1n+L.at(-1)[1]-L[0][1]+R.at(-1)[1]-R[0][1],dy=L.at(-1)[1]-R[0][1]+W*S*10n;R=R.map(([x,y])=>[x,y+dy]);
 let A=L.concat(R),B=Array.from({length:t+1},(_,i)=>{let z=BigInt(i);return [10n*z,10n*z+z*z]});
 return [A,B,B.map(([x,y])=>[-y,x]),B.map(([x,y])=>[-x,-y])]
}
function verifyPair(t,exact=true){let C=[[0n,0n],[1n,0n],[1n,1n],[0n,1n]],P=pairFamily(t),z=control(P,C),a=2*t+2,N=3*t+3,U=sumCapacity(z),cap=caps(z),T=maxChoice(cap,N);assert(z.K===N+1&&z.N===N);assert(T.ok,"center feasibility");assert(U.sum===U.max+ball(N,t));assert(JSON.stringify(z.r)===JSON.stringify([[0,a,a,a],[t,0,t,t],[t,t,0,t],[t,t,t,0]]),"r");assert(z.d[0][1][2]===t+1&&z.d[0][2][3]===t+1&&z.d[0][1][3]===0,"d");
 let actual=null;if(exact){let Q=place(P,C);actual=chi(Q);assert(actual===N+1)}
 return {t,n:P.flat().length,K:z.K,N:z.N,actual,cuts:z.cuts,V:U.V.map(String),sum:String(U.sum),max:String(U.max),overshoot:String(U.sum-U.max),packing:T.proof};
}

function supportPack(N,s,D){
 let q=s.map(x=>x+1),S=q.reduce((a,b)=>a+b,0);assert(S<=N+1);let C=[],lo=0;
 if(S===N+1)q[0]--;
 for(let x of q){C.push(((1<<x)-1)<<lo);lo+=x}
 function pop(x){let c=0;while(x){x&=x-1;c++}return c}
 for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){let dist=pop(C[i]^C[j]);assert(dist>=s[i]+s[j]+1&&dist<=D[i][j]);}
 let covered=0;for(let w=0;w<1<<N;w++){let k=C.filter((c,i)=>pop(c^w)<=s[i]).length;assert(k<=1);covered+=k}
 assert(BigInt(covered)===s.reduce((z,x)=>z+ball(N,x),0n));
 return {C,covered,intersection:(1<<N)-covered}
}
function bruteThree(N,s,D){
 let W=1<<N,pc=x=>{let z=0;while(x){x&=x-1;z++}return z},best=W;
 for(let a=0;a<W;a++)if(pc(a)<=D[0][1])for(let b=0;b<W;b++)if(pc(b)<=D[0][2]&&pc(a^b)<=D[1][2]){
 let n=0;for(let w=0;w<W;w++)if(pc(w)>s[0]&&pc(w^a)>s[1]&&pc(w^b)>s[2])n++;
 best=Math.min(best,n);
 }return best;
}
function highGroups(N,t){
 let G=Array.from({length:t+1},(_,i)=>sharp(i,N-i)),S=G.flat(2).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n;G=G.map(P=>P.map(([x,y])=>[x*10n*S,y]));S=G.flat(2).reduce((a,b)=>a>b?a:b)+1n;let R=100n*S*S;
 let P=G.flatMap((Q,i)=>Q.map(([x,y])=>[R*BigInt(i)+x,R*BigInt(i)**2n+y]));
 assert(gp(P));return P;
}
function complete(t){
 let N=3*t+3,C=[[0n,0n],[1n,0n],[1n,1n],[0n,1n]],P0=pairFamily(t)[0],G=highGroups(N,t),Y=G.map(p=>p[1]).reduce((a,b)=>a>b?a:b)+1n;
 G=G.map(([x,y])=>[x*Y*10n,y]);let P=[P0,G,G.map(([x,y])=>[-y,x]),G.map(([x,y])=>[-x,-y])];
 assert(BigInt(G.length)===ball(N,t));let z=control(P,C),Q=place(P,C),h=chi(Q);assert(z.K===N+1&&h===N+1);
 for(let i=1;i<4;i++)for(let j=0;j<4;j++)if(j!==i){assert(z.r[i][j]===t);for(let k=0;k<4;k++)if(k!==i&&k!==j)assert(z.d[i][j][k]===t)}
 return {t,N,K:h,local:P0.length,complement:G.length,total:Q.length,bound:String(1n<<BigInt(N)),localConditional:String((1n<<BigInt(N))-3n*ball(N,t))}
}

function cmpSlope(a,b){let z=a[1]*b[0]-b[1]*a[0];return z<0n?-1:z>0n?1:0}
function chooseDirs(P,a,K){
 let N=K-1,U0=[0n,1n],E=[];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let e=sub(P[j],P[i]);if(e[0]<0n)e=e.map(x=>-x);if(e[0]===0n)return null;E.push(e)}
 E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);
 let cand=[];for(let i=0;i+1<E.length;i++){let u=[2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]],r=rank(P,u),d=rank(P,u,U0);if(r>=0&&r<N&&d<=a-1)cand.push({u,r,d,v:N-1-r})}
 let best=null;
 for(let z=0;z<Math.min(20,cand.length);z++){let S=[cand[rand(cand.length)]];
 for(let q of cand){if(S.includes(q))continue;let T=S.concat([q]).sort((a,b)=>-cmpSlope(a.u,b.u)),sum=T.reduce((z,p)=>z+p.v+1,0);if(sum>N+1)continue;let ok=true;for(let i=0;i<T.length;i++){let g=T[i].v+1;for(let j=i+1;j<T.length;j++){g+=T[j].v+1;if(g+rank(P,T[i].u,T[j].u)>N)ok=false;}}if(ok)S=T;if(S.length>=4)break;}
 if(S.length>=2&&(!best||S.length>best.length))best=S;
 }
 return best;
}
function farCenters(U){
 let C=[[0n,0n]];for(let i=0;i<U.length;i++){let M=1n,q;for(;;){q=U[i].map(z=>z*M);if(q[0]>C.at(-1)[0]){let e=sub(q,C.at(-1));if(i===U.length-1||cmpSlope(e,U[i+1])>0)break;}M*=2n;}C.push(q);}
 for(let i=1;i+1<C.length;i++)assert(cmpSlope(sub(C[i],C[i-1]),sub(C[i+1],C[i]))>0);
 return C;
}
function anchored(P,a,K,S){
 let U=S.map(z=>z.u),C=farCenters(U),G=[P];
 for(let i=1;i<C.length;i++){let h=sub(C[i],C[i-1]),l=i+1<C.length?sub(C[i+1],C[i]):[h[0],h[1]-h[0]],den=2n*h[0]*l[0],num=h[1]*l[0]+l[1]*h[0],Q=sharp(a,S[i-1].v),span=Q.at(-1)[1]-Q[0][1]+1n,M=10n*den*span*h[0];
 G.push(Q.map(([x,y])=>[M*x,(M/den)*num*x+y]));
 }
 let A=G.flat(2).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=C.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*A*A*B;
 let Q=G.flatMap((S,i)=>S.map(([x,y])=>[x+M*C[i][0],y+M*C[i][1]]));
 assert(gp(Q));let H=chi(Q),cup=rank(Q,[0n,1n]);assert(H<=K&&cup<=a,"anchored constraints");
 if(a<=2)assert(BigInt(Q.length)<=ball(K-1,a));return {n:P.length,total:Q.length,K,H,a,cup,S:S.map(z=>({u:z.u.map(String),r:z.r,d:z.d,v:z.v})),C:C.map(q=>q.map(String)),P:P.map(p=>p.map(String)),complements:G.slice(1).map(Q=>Q.length)};
}
const cache=new Map();
function patterns(N){
 if(cache.has(N))return cache.get(N);let W=1<<N,Q=[];
 for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++){let d=N-a-b-c,m2=((1<<(c+d))-1)<<(a+b),m3=(((1<<b)-1)<<a)|(((1<<d)-1)<<(a+b+c)),M=N+1,H=new Uint32Array(M**3);
 function pc(x){let z=0;while(x){x&=x-1;z++}return z}
 for(let w=0;w<W;w++){let x=pc(w),y=pc(w^m2),z=pc(w^m3);H[(x*M+y)*M+z]++}
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)for(let k=0;k<M;k++){let u=(i*M+j)*M+k;H[u]+=(i?H[u-M*M]:0)+(j?H[u-M]:0)+(k?H[u-1]:0)-(i&&j?H[u-M*M-M]:0)-(i&&k?H[u-M*M-1]:0)-(j&&k?H[u-M-1]:0)+(i&&j&&k?H[u-M*M-M-1]:0)}
 Q.push({pat:[a,b,c,d],dist:[c+d,b+d,b+c],H});
 }
 cache.set(N,Q);return Q
}
function triCap(P,U){
 let K=chi(P),N=K-1;if(N<1||N>10)return null;let r=U.map(u=>rank(P,u)),d=[rank(P,U[0],U[1]),rank(P,U[0],U[2]),rank(P,U[1],U[2])];if(r.some(x=>x<0)||d.some(x=>x<0))return null;
 let cap=[Math.min(N,r[0]+r[1]-2*d[0]),Math.min(N,r[0]+r[2]-2*d[1]),Math.min(N,r[1]+r[2]-2*d[2])],M=N+1,at=(r[0]*M+r[1])*M+r[2],best=1<<N,pat=null;
 for(let Q of patterns(N))if(Q.dist.every((x,i)=>x<=cap[i])&&Q.H[at]<best){best=Q.H[at];pat=Q.pat;}
 return {K,N,r,d,cap,best,pat}
}

function sloped(Q,lo,hi){
 assert(cmpSlope(lo,hi)<0);let den=2n*lo[0]*hi[0],num=lo[1]*hi[0]+hi[1]*lo[0],span=Q.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*den*span*lo[0]*hi[0];return Q.map(([x,y])=>[M*x,(M/den)*num*x+y]);
}
function splitComplete(P,K,u1,u2,v1,v2){
 let C=farCenters([u1,u2]),crossSlope=sub(C[2],C[1]),A=sloped(sharp(2,v1),crossSlope,u1),B=sloped(Array.from({length:v2+1},(_,i)=>[BigInt(i),-BigInt(i*i)]),crossSlope,u2);
 let G=[P,A,B],S=G.flat(2).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,T=C.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*S*S*T,Pfull=G.flatMap((Q,i)=>Q.map(([x,y])=>[x+M*C[i][0],y+M*C[i][1]]));
 assert(gp(Pfull));let H=chi(Pfull),a=rank(Pfull,[0n,1n]);assert(H<=K&&a<=2,"split preserve");return{fullN:Pfull.length,fullChi:H,fullCup:a}
}
function tripleBound(P,u1,u2){
 let U0=[0n,1n],R=triCap(P,[U0,u1,u2]);if(!R||R.r[0]!==2||R.r[1]<2||R.r[2]<2)return null;let N=R.N,r1=R.r[1],r2=R.r[2],d1=R.d[0],d2=R.d[1],q=R.d[2],v1=N-1-r1,v2=N-1-r2,F=Number(ball(N,2)),type,bnd;
 function omit(v){return Number(choose(v+2,2))}
 let a1=v1>=0&&d1<2,a2=v2>=0&&d2<2;
 if(!a1&&!a2){type="redundant";bnd=F}
 else if(!a1||!a2){type="single";bnd=F-omit(a1?v1:v2)}
 else if(d1===0&&d2===0){assert(r1===r2&&q===r1&&v1===0);type="same";bnd=F-1}
 else if(r2<r1){assert(r2===r1-1&&q===r2);type="containedR";bnd=F-omit(v2)}
 else if(q===r1){type="containedL";bnd=F-omit(v1)}
 else {
  assert(d1===1&&r2>=r1&&q===r1-1);type="split";bnd=F-omit(v1)-(v2+1);let W=splitComplete(P,R.K,u1,u2,v1,v2);assert(W.fullN===P.length+omit(v1)+v2+1&&W.fullN<=F);
  R.split=W;
 }
 assert(P.length<=bnd&&bnd<=R.best,"triple geometric vs cube bound");
 return{type,bnd,R,v1,v2,P:P.map(p=>p.map(String)),U:[u1,u2].map(p=>p.map(String))}
}
function testBounds(N){
 let cnt=0,tested=0,split=0,rich=0,counts={},witness=null,first=null;
 for(let z=0;z<N;z++){let P=randStock(4+rand(9)),K=chi(P),a=rank(P,[0n,1n]);if(a!==2||K<4||K>10)continue;cnt++;
 let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let e=sub(P[j],P[i]);if(e[0]<0n)e=e.map(x=>-x);E.push(e)}E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);
 let cand=[[E[0][0],E[0][1]-2n*E[0][0]],[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)cand.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);cand.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);
 if(cand.length<2)continue;
 for(let q=0;q<5;q++){let i=rand(cand.length),j=rand(cand.length);if(i===j)continue;let u1=cand[Math.max(i,j)],u2=cand[Math.min(i,j)],R=tripleBound(P,u1,u2);if(!R)continue;tested++;counts[R.type]=(counts[R.type]||0)+1;if(R.type==="split"){split++;if(!first)first=R;if(R.v1>0&&R.v2>0){rich++;if(!witness)witness=R;}}}
 }
 return{cnt,tested,split,rich,counts,first,witness}
}

function runAnch(N){
 let cnt=0,good=0,maxk=0,many=0,first=null,big=null,nonzero=0,both=0,maxV=-1,nonzeroRec=null;
 for(let z=0;z<N;z++){let P=randStock(4+rand(7)),a=rank(P,[0n,1n]),K=chi(P);if(a!==2||K<4)continue;cnt++;let S=chooseDirs(P,a,K);if(!S)continue;let Q=anchored(P,a,K,S);good++;if(S.some(z=>z.v>0))nonzero++;if(S.every(z=>z.v>0))both++;if(S.reduce((a,z)=>a+z.v,0)>maxV){maxV=S.reduce((a,z)=>a+z.v,0);nonzeroRec=Q;}maxk=Math.max(maxk,S.length);if(S.length>=3)many++;if(!first)first=Q;if(!big||S.length>big.S.length)big=Q;}
 return {cnt,good,maxk,many,first,big,nonzero,both,maxV,nonzeroRec}
}

function floorControl(n){
 let checked=0,inner=0,convex=0,conjectureFail=0,sharp=null,U=[[1n,0n],[1n,1n],[0n,1n]];
 for(let i=0;i<n;i++){let P=randStock(3+rand(12)),R=triCap(P,U);if(!R)continue;checked++;assert(R.best>=R.K);let d=Math.min(...R.d);if(d){inner++;assert(BigInt(R.best)>=ball(R.N,d))}if(P.length===R.K){convex++;assert(R.best>=P.length)}if(R.best<P.length)conjectureFail++;}
 return{checked,inner,convex,conjectureFail}
}
function packet(mode){return{mode,anchored:runAnch(mode==="small"?3000:15000),triple:testBounds(mode==="small"?3000:20000),floor:floorControl(mode==="small"?500:5000)}}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
