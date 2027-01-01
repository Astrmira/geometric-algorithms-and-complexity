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
 A(new Set(ans).size===pts.length&&[...ans].every((s,i)=>L[i].includes(s)));let phaseSummary={};for(let {m,g}of rows){let key=m+','+g.length;phaseSummary[key]=(phaseSummary[key]||0)+1;}return {ok:true,edgeCount:L.reduce((a,b)=>a+b.length,0),inner:pts.length,visits,phaseSummary};}


function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function rat(a,b=1n){let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g];}
function radd(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function ray(n,d){let u=((n%(2n*d))+2n*d)%(2n*d),s=u<d?1n:-1n;u%=d;return [rat(s*(d*d-u*u),d*d+u*u),rat(s*2n*u*d,d*d+u*u)];}

const rsub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),rmul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),rdiv=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),rcmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
function abs(x){return x<0n?-x:x;}
function max(A){return A.flat().reduce((a,b)=>abs(b)>a?abs(b):a,0n);}
function axes(p){let K=p.length,C=[];for(let i=0;i<K;i++){let d=4n*BigInt((K+2)**2),t=BigInt(2*i-p[i])*d+BigInt(i+1);C.push(ray(t,d*BigInt(K)));}let D=1n;for(let c of C)for(let [a,b]of c)D=lcm(D,b);return C.map(c=>c.map(([a,b])=>a*(D/b)));}
function innerPaths(p){let K=p.length,L=[],LO=Array.from({length:K},(_,i)=>Math.floor((i-K+1)/2)),HI=Array.from({length:K},(_,i)=>Math.floor(i/2));for(let j=0;j<K;j++){let q=p[j];if(q<0)continue;let s=(2*j-q+2*K)%(2*K),cap=j-q-1+(2*j<q?K:0);if(s<K)HI[s]=Math.min(HI[s],cap);else LO[s-K]=Math.max(LO[s-K],s-K-cap);}
 for(let w=0;w<1<<K;w++){let c=pc(BigInt(w));if(c&1)continue;let x=-c/2,Z=[],ok=true;for(let i=0;i<K;i++){if(x<LO[i]||x>HI[i]){ok=false;break;}Z.push(x);x+=w>>i&1;}if(ok)L.push(Z);}return L;}
function center(p){let K=p.length,T=innerPaths(p),P=T.map(()=>[0n,0n]),pow=1n,base=BigInt(K+2)**6n;if(!P.length)return P;for(let i=0;i<K;i++){let a=Math.min(...T.map(x=>x[i])),b=Math.max(...T.map(x=>x[i]));for(let j=a+1;j<=b;j++){let [u,v]=ray(BigInt(i*(K+2)+j-a),BigInt(K*(K+2))),d=lcm(u[1],v[1]);for(let k=0;k<T.length;k++)if(T[k][i]>=j){P[k][0]+=u[0]*(d/u[1])*pow;P[k][1]+=v[0]*(d/v[1])*pow;}pow*=base;}}return P;}
function local(K,row,angles){let widths=Array.from({length:K-1},(_,i)=>Math.min(K-1,...row.filter(([a,b])=>b<i+1).map(([a])=>a))),cells=[];for(let r=1;r<K;r++)for(let x=1;x<=Math.min(K-r,widths[r-1]);x++)cells.push([x,r]);cells.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);if(!cells.length)return [[0n,0n]];
 let bounds=[rsub(angles[0],[1n,1n]),...angles,radd(angles.at(-1),[1n,1n])],dirs=[];for(let j=1;j<=cells.length;j++){let [x,r]=cells[j-1],h=row.filter(([a])=>a<x).length,t=radd(bounds[h],rmul(rsub(bounds[h+1],bounds[h]),rat(BigInt(j),BigInt(cells.length+1))));dirs.push(t);}
 let O=[...angles,...dirs].sort(rcmp),gap=rsub(O[1],O[0]);for(let i=1;i+1<O.length;i++){let d=rsub(O[i+1],O[i]);if(rcmp(d,gap)<0)gap=d;}let ratio=rmul([4n,1n],rdiv(rsub(O.at(-1),O[0]),gap)),base=4n+ratio[0]/ratio[1],D=1n;for(let t of dirs)D=lcm(D,t[1]);let V=dirs.map((t,j)=>{let p=base**BigInt(j);return[p*D,p*t[0]*(D/t[1])];});
 let P=[];function extend(d){let X=0n,Y=0n;for(let j=0;j<cells.length;j++){let [x,r]=cells[j];if(r<=d.length&&x<=d[r-1]){X+=V[j][0];Y+=V[j][1];}}P.push([X,Y]);if(!d.length){for(let x=1;x<=widths[0];x++)extend([x]);}else if(d.length+d[0]<K){for(let x=1;x<=Math.min(d.at(-1),widths[d.length]||0);x++)extend(d.concat([x]));}}extend([]);return P;}
function bank(p){let K=p.length,C=axes(p),Q=center(p),G=[];for(let i=0;i<K;i++){let [x,y]=C[i],cuts=[[[0n,1n],0,p[i]]];for(let d=1;d<K;d++){let j=(i+d)%K,u=C[j][0]-x,v=C[j][1]-y;A(-x*u-y*v>0n);let ang=rat(-x*v+y*u,-x*u-y*v);cuts.push([ang,Math.max(0,d-1-p[j]),Math.min(p[i],K-1-d)]);}cuts.sort((a,b)=>rcmp(a[0],b[0]));let row=cuts.map((_,r)=>[Math.min(...cuts.slice(r).map(x=>x[1])),Math.min(...cuts.slice(0,r+1).map(x=>x[2]))]);G.push(local(K,row,cuts.map(x=>x[0])).map(([u,v])=>[-x*u+y*v,-y*u-x*v]));}
 let size=max(C)+1n,rad=max(G.flat().concat(Q))+1n,scale=128n*size*rad*rad,P=G.flatMap((g,i)=>g.map(([u,v])=>[u+C[i][0]*scale,v+C[i][1]*scale])).concat(Q),d=2n*max(P)+1n;return P.map(([x,y])=>[d*x+y,y]).sort((a,b)=>sg(a[0]-b[0]));}

let out=[],p0=Array.from({length:7},(_,i)=>Array(i+3).fill(0)).concat([Array(6).fill(1),Array(7).fill(1),Array(8).fill(2),[0,1,1,0,1],[0,1,2,0,1,1,0],[1,2,2,1,0,1,1,0]]);
for(let p of p0){let P=bank(p),H=hull(P),K=Kcalc(P),gp=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){A(O(P[i],P[j],P[k])!==0n);gp++;}
 A(K===p.length&&H.length===K&&P.length===1<<(K-1));let c=vm(P,H);A(c.ok);let double=null,split=0;
 if(p.every(x=>x===0)){for(let x=0;x<P.length;x++)if(!H.includes(x)){let Q=H.map(i=>P[i]).concat([P[x]]),Z=cpAngular(Q,K,H.map((_,i)=>i)),G=new Map;for(let i=0;i<K;i++){let key=Z.map(m=>m>>i&1).join('');G.set(key,(G.get(key)||0)|1<<i);}if(K&1)A(Z.length===K&&G.size===K);else{A(Z.length===K-1&&G.size===K-1);let d=[...G.values()].find(g=>pc(BigInt(g))===2);if(double===null)double=d;A(double===d&&[...G.values()].every(g=>pc(BigInt(g))===1||g===double));}}
 for(let [key,v] of Object.entries(c.phaseSummary)){let [m,g]=key.split(',').map(Number);A(m>=K-1&&g>=K-1);if(g===K)split+=v;}if(K&1)A(split===c.inner);else A(split>=K-2);}
 out.push({p,n:P.length,h:H.length,K,gp,c,double,split});}
console.log(JSON.stringify(out,null,2));

