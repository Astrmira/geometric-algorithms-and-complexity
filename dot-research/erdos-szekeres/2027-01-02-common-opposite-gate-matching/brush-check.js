'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1)[1]>Q.at(-1)[1]?P.at(-1)[1]:Q.at(-1)[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(([x,y])=>[x+BigInt(P.length),y+rise]));}
let memo=new Map;function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P=(!a||!b)?[[0n,0n]]:join(block(a-1,b),block(a,b-1));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i).sort((i,j)=>sg(P[i][0]-P[j][0])||sg(P[i][1]-P[j][1]));function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=P[i],b=P[j];A(b[0]>a[0]);E.push([i,j,b[0]-a[0],b[1]-a[1]]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}
const b=i=>1n<<BigInt(i),has=(s,i)=>Boolean(s&b(i));
function pc(s){let k=0;while(s){s&=s-1n;k++;}return k;}
function Cop(P){return P.map((p,i)=>{let S=new Set;for(let j=0;j<P.length;j++)if(j!==i){let L=0n,R=0n;for(let k=0;k<P.length;k++)if(k!==i){let v=O(p,P[j],P[k]);if(v>=0n)L|=b(k);if(v<=0n)R|=b(k);}S.add(L);S.add(R);}let T=[...S];return T.filter(s=>!T.some(t=>t!==s&&(s&t)===s));});}
function inside(p,a,b,c){let d=sg(O(a,b,c));return d!==0&&sg(O(p,b,c))===d&&sg(O(a,p,c))===d&&sg(O(a,b,p))===d;}



function cpAngular(P,x,H,CPS=null){let E=[];function half(a,b){return b>0n||b===0n&&a>=0n?0:1;}
 for(let j=0;j<P.length;j++)if(j!==x){let a=P[j][0]-P[x][0],b=P[j][1]-P[x][1];E.push([b,-a,1,j],[-b,a,0,j]);}
 let init=0n; // before any angle0 events, n=(1,-epsilon); equality y sign resolves
 for(let j=0;j<P.length;j++)if(j!==x){let [a,b0]=[P[j][0]-P[x][0],P[j][1]-P[x][1]];if(a>0n||a===0n&&b0<0n)init|=b(j);}
 E.sort((a,b)=>half(a[0],a[1])-half(b[0],b[1])||-sg(a[0]*b[1]-a[1]*b[0]));
 let T=[],z=init;for(let i=0;i<E.length;i++){let e=E[i];if(e[2])z|=b(e[3]);else z&=~b(e[3]);if(e[2]&&!E[(i+1)%E.length][2])T.push(z);}
 A(z===init);let expected=(CPS||Cop(P))[x];A(expected.length===T.length&&T.every(t=>expected.includes(t)),'cp order');
 return T.map(t=>H.reduce((s,h,j)=>has(t,h)?s:s|1<<j,0));}

function vm(P,H){let h=H.length,M=1<<h,PC=new Uint8Array(M);for(let i=1;i<M;i++)PC[i]=PC[i>>1]+(i&1);
 let pts=P.map((_,i)=>i).filter(i=>!H.includes(i)),CPS=Cop(P),L=[],rows=[];
 for(let x of pts){let C=cpAngular(P,x,H,CPS),m=C.length,r=(m-1)/2,q=r+1,G=new Map;
 for(let j=0;j<h;j++){let I=C.map((c,i)=>(c>>j)&1),s=I.findIndex((v,i)=>v&&!I[(i+m-1)%m]);A(s>=0&&I.reduce((a,b)=>a+b,0)===r);for(let i=0;i<m;i++)A(I[(s+i)%m]===Number(i<r));G.set(s,(G.get(s)||0)|1<<j);}
 let g=[...G.values()];A(g.length>=3);let allowed=[];for(let S=1;S<M;S++){let s=PC[S];if(s>=3&&(s&1)&&s<=m&&g.every(a=>PC[a&S]<=s>>1))allowed.push(S);}
 A(allowed.length>0);L.push(allowed);rows.push({x,m,g});}
 let own=Int32Array.from({length:M},()=>-1),ans=Int32Array.from({length:pts.length},()=>-1),seen=new Int32Array(M),stamp=0,visits=0;
function dfs(i){visits++;for(let S of L[i]){if(seen[S]===stamp)continue;seen[S]=stamp;if(own[S]<0||dfs(own[S])){own[S]=i;ans[i]=S;return true;}}return false;}
for(let i of L.map((_,i)=>i).sort((a,b)=>L[a].length-L[b].length)){stamp++;if(!dfs(i)){let U=new Set([i]),V=new Set,stack=[i];while(stack.length){let j=stack.pop();for(let S of L[j])if(!V.has(S)){V.add(S);let k=own[S];A(k>=0);if(!U.has(k)){U.add(k);stack.push(k);}}}A(V.size<U.size);return {ok:false,witness:[...U].map(i=>({...rows[i],allowed:L[i]})),neighbors:[...V]};}}
 return {ok:true,edgeCount:L.reduce((a,b)=>a+b.length,0),inner:pts.length,visits};}

{function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b];}return a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),div=(a,b)=>rat(a[0],a[1]*BigInt(b));
function ray(t){let [a,b]=t,u=((a%(2n*b))+2n*b)%(2n*b),s=u<b?1n:-1n;u%=b;return [rat(s*(b*b-u*u),b*b+u*u),rat(s*2n*u*b,b*b+u*u)];}
function direction(t){return ray(t).map(([a,b])=>a*1000000000n/b);}
function axes(K){let C=[];for(let i=0;i<K;i++)C.push(ray(div(add(rat(2*i),rat(i+1,4*(K+2)**2)),K)));let D=1n;for(let c of C)for(let [a,b]of c)D=D/gcd(D,b)*b;return C.map(c=>c.map(([a,b])=>a*(D/b)));}
function local(a,M,b,p){A(p===1);let S=Array.from({length:M-2*b},(_,i)=>Array.from({length:M},(_,t)=>Number(b+i<t))),P=S.map(()=>[0n,0n]),power=1n;for(let s=0;s<M;s++){let L=S.map(q=>q[s]);for(let j=Math.min(...L)+1;j<=Math.max(...L);j++){let u=add(a,div(add(rat(s),rat(17+j,47)),M)),[x,y]=direction(u);for(let k=0;k<L.length;k++)if(L[k]>=j){P[k][0]+=power*x;P[k][1]+=power*y;}power*=1000000000n;}}return P;}
function abs(x){return x<0n?-x:x;}
function maxAbs(P){let m=0n;for(let p of P)for(let x of p)if(abs(x)>m)m=abs(x);return m;}
function make(k,r,M,b,p){let m=2*k+1,G=[];for(let t=0;t<r*m+2;t++){let i=Math.floor(t/m),j=t%m,a=div(add(add(rat(2*j),rat(1,31)),rat(i,4*(r+1))),m),[x,y]=direction(a),P=local(a,M,b,p),base=10n**BigInt(8*(t+1))*(1n+maxAbs(P));G.push(P.map(([u,v])=>[base*x+u,base*y+v]));}return G;}
const k=10,r=3,m=(r*(2*k+1)+2),Ktarget=Math.floor((m-1)/(r+1));
let G=make(k,r,11,4,1),H0=axes(Ktarget),C0=[[0n,0n],[3271n,1289n],[2467n,-1171n]],R=1n+maxAbs(C0.concat(...G)),H=H0.map(([u,v])=>[u*R*100000000n,v*R*100000000n]),P=C0.concat(...G).concat(H).map((p,i)=>({p,i})).sort((a,b)=>sg(a.p[0]-b.p[0])),labels=Array(P.length);P.forEach((x,i)=>labels[x.i]=i);P=P.map(x=>x.p);
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)A(O(P[i],P[j],P[k])!==0n,'GP');
let HH=hull(P),K=Kcalc(P);A(HH.length===Ktarget&&K===Ktarget);A(HH.every(i=>labels.indexOf(i)>=C0.length+G.reduce((a,b)=>a+b.length,0)));
 console.log(JSON.stringify({n:P.length,K,h:HH.length,GP:P.length*(P.length-1)*(P.length-2)/6}));let res=vm(P,HH);console.log(JSON.stringify(res));}

