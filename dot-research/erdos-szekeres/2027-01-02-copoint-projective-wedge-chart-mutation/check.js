'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1)[1]>Q.at(-1)[1]?P.at(-1)[1]:Q.at(-1)[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(([x,y])=>[x+BigInt(P.length),y+rise]));}
let memo=new Map;function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P=(!a||!b)?[[0n,0n]]:join(block(a-1,b),block(a,b-1));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x;
const det=(a,b,c)=>dot(cross(a,b),c);
function diff(a,b){return [b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]];}
function orient(a,b,c){let b0=diff(a,b),c0=diff(a,c);return b0[0]*c0[1]-b0[1]*c0[0];}
const O=orient; // redefine preamble below
function px(a,b){return sg(a[0]*b[2]-b[0]*a[2]);}
function canon(P,L){let idx=L.findIndex(x=>x!==0n),J=[0,1,2].filter(i=>i!==idx);let R=P.map(v=>{let w=dot(v,L),s=BigInt(sg(w));A(s!==0n);return [v[J[0]]*s,v[J[1]]*s,w*s];});
 outer:for(let t=0n;;t++){let Q=R.map(([x,y,w])=>[x+t*y,y,w]).sort(px);for(let i=1;i<Q.length;i++)if(!px(Q[i-1],Q[i]))continue outer;return Q;}}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i);function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [x,y]=diff(P[i],P[j]);A(x>0n);E.push([i,j,x,y]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}
const b=i=>1n<<BigInt(i),has=(s,i)=>Boolean(s&b(i));
function pc(s){let k=0;while(s){s&=s-1n;k++;}return k;}
function Cop(P){return P.map((p,i)=>{let S=new Set;for(let j=0;j<P.length;j++)if(j!==i){let L=0n,R=0n;for(let k=0;k<P.length;k++)if(k!==i){let v=O(p,P[j],P[k]);if(v>=0n)L|=b(k);if(v<=0n)R|=b(k);}S.add(L);S.add(R);}let T=[...S];return T.filter(s=>!T.some(t=>t!==s&&(s&t)===s));});}
function inside(p,a,b,c){let d=sg(O(a,b,c));return d!==0&&sg(O(p,b,c))===d&&sg(O(a,p,c))===d&&sg(O(a,b,p))===d;}



function cpAngular(P,x,H,CPS=null){let E=[];function half(a,b){return b>0n||b===0n&&a>=0n?0:1;}
 for(let j=0;j<P.length;j++)if(j!==x){let [a,b]=diff(P[x],P[j]);E.push([b,-a,1,j],[-b,a,0,j]);}
 let init=0n; // before any angle0 events, n=(1,-epsilon); equality y sign resolves
 for(let j=0;j<P.length;j++)if(j!==x){let [a,b0]=diff(P[x],P[j]);if(a>0n||a===0n&&b0<0n)init|=b(j);}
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


function chartMasks(P){let M=new Map;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
 let L=cross(P[i],P[j]),u=cross(P[j],L),v=cross(L,P[i]);
 let big=1n;for(let p of P){big=big>abs(dot(p,u))+abs(dot(p,v))+1n?big:abs(dot(p,u))+abs(dot(p,v))+1n;}
 for(let s of [-1n,1n])for(let t of [-1n,1n]){
 let Q=L.map((z,k)=>big*z+s*u[k]+t*v[k]),mask=0n;for(let k=0;k<P.length;k++){let d=dot(Q,P[k]);A(d!==0n);if(d>0n)mask|=b(k);}
 if(!has(mask,0)){mask^=(1n<<BigInt(P.length))-1n;Q=Q.map(x=>-x);}
 M.set(String(mask),Q);
 }}A(M.size===P.length*(P.length-1)/2+1,'chart count');return M;}

function normSign(mask,n){return has(mask,0)?mask:mask^((1n<<BigInt(n))-1n);}
function orderOn(P,x){let E=[];for(let y=0;y<P.length;y++)if(y!==x){let a=cross(P[x],P[y]);if(a[1]<0n||a[1]===0n&&a[0]<0n)a=a.map(z=>-z);E.push({y,a});}E.sort((u,v)=>-sg(u.a[0]*v.a[1]-u.a[1]*v.a[0]));return E;}
function edgesOn(P,E){let F=[];for(let k=0;k<E.length;k++){let u=E[k],v=E[(k+1)%E.length],a=u.a.map((z,i)=>z+(k+1===E.length?-v.a[i]:v.a[i]));let S=sg(dot(a,P[u.y])*dot(a,P[v.y]));A(S!==0,'edge signs');F.push({i:u.y,j:v.y,S});}return F;}
function indicator(e,m){return e.S===(has(m,e.i)===has(m,e.j)?1:-1)?1:0;}
function gm(F,m){return F.reduce((z,e)=>z+indicator(e,m),0);}
function eventM(P,x){let E=[];for(let y=0;y<P.length;y++)if(y!==x){let [a,b]=diff(P[x],P[y]);E.push([b,-a,1],[-b,a,0]);}let half=(a,b)=>b>0n||b===0n&&a>=0n?0:1;E.sort((a,b)=>half(a[0],a[1])-half(b[0],b[1])||-sg(a[0]*b[1]-a[1]*b[0]));return E.reduce((z,e,k)=>z+Number(e[2]&&!E[(k+1)%E.length][2]),0);}
function chartWithIds(P,L){let idx=L.findIndex(x=>x!==0n),J=[0,1,2].filter(i=>i!==idx);return P.map(v=>{let w=dot(v,L),s=BigInt(sg(w));A(s!==0n);return [v[J[0]]*s,v[J[1]]*s,w*s];});}
let report={count:0,eligible:0,inner:0,edges:0,hist:{},stocks:[],counter:null,tally:{rootChart:0,wedge:0,chartAdj:0,mutations:0,plus2:0,minus2:0,same:0,hullInc:0,edgeVertexTests:0}};
function test(P,name){P=P.map(p=>p.length===2?p.concat(1n):p);let n=P.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!det(P[i],P[j],P[k]))return false;
 let C=chartMasks(P),Hhist={},elig=0,E=0,I=0,F=Array.from({length:n},(_,x)=>orderOn(P,x)),G=F.map(o=>edgesOn(P,o)),MS=new Map;
 let countW=G.map(g=>g.map(()=>0)),totM=Array(n).fill(0);
 for(let [ms,L] of C){let m=BigInt(ms),Q=canon(P,L),H=hull(Q),K=Kcalc(Q);A(K>=H.length);Hhist[H.length]=(Hhist[H.length]||0)+1;report.count++;
 let Qids=chartWithIds(P,L),M=G.map((g,x)=>{let v=gm(g,m);A(v===eventM(Qids,x),'wedge exact m');report.tally.rootChart++;totM[x]+=v;for(let k=0;k<g.length;k++){countW[x][k]+=indicator(g[k],m);report.tally.wedge++;}return v;});A(M.filter(v=>v===1).length===H.length,'hull');
 MS.set(ms,M);
 if(K!==H.length)continue;report.eligible++;elig++;report.hist[K]=(report.hist[K]||0)+1;
 let V=vm(Q,H);if(!V.ok){report.counter={name,orig:P.map(p=>p.map(String)),L:L.map(String),chart:Q.map(p=>p.map(String)),H,K,V};return true;}
 E+=V.edgeCount;I+=V.inner;report.inner+=V.inner;report.edges+=V.edgeCount;
 }
 let hullSum=Object.entries(Hhist).reduce((z,[h,c])=>z+Number(h)*c,0);A(hullSum===2*n*(n-1),'hull incidence double count');report.tally.hullInc+=hullSum;
 // Count chart cells in each projective wedge using actual vertices.
 for(let x=0;x<n;x++){let sum=0;for(let k=0;k<G[x].length;k++){let e=G[x][k],v=0;for(let a=0;a<n;a++)if(a!==e.i&&a!==e.j)for(let b0=a+1;b0<n;b0++)if(b0!==e.i&&b0!==e.j){let w=cross(P[a],P[b0]);if(sg(dot(w,P[e.i])*dot(w,P[e.j]))===e.S)v++;report.tally.edgeVertexTests++;}A(countW[x][k]===n-1+v,'wedge cell count');sum+=n-1+v;}A(sum===totM[x]);}
 let adj=0,del=Array.from({length:n},(_,x)=>Array.from({length:n},(_,y)=>x===y?null:edgesOn(P,F[x].filter(t=>t.y!==y))));
 for(let [ms,M] of MS){let m=BigInt(ms),degree=0;for(let y=0;y<n;y++){let q=normSign(m^b(y),n),N=MS.get(String(q));if(!N)continue;degree++;if(q<m)continue;adj++;A(M[y]===1&&N[y]===1,'boundary line');
 for(let x=0;x<n;x++)if(x!==y){let g=G[x],i0=g.findIndex(e=>e.i===y),i1=g.findIndex(e=>e.j===y);let a=indicator(g[i0],m),b0=indicator(g[i1],m),base=gm(del[x][y],m);A(base===gm(del[x][y],q),'deletion same chart');A(M[x]===base+2*a*b0&&N[x]===base+2*(1-a)*(1-b0),'mutation');let d=N[x]-M[x];if(d===2)report.tally.plus2++;else if(d===-2)report.tally.minus2++;else {A(d===0);report.tally.same++;}report.tally.mutations++;}
 }A(degree===M.filter(v=>v===1).length,'dual chamber degree');}
 A(adj===n*(n-1),'dual edges');report.tally.chartAdj+=adj;
 report.stocks.push({name,N:n,charts:C.size,eligible:elig,inner:I,edges:E,Hhist,hullSum});return false;}
let seed=0x51a9db7b;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
for(let K=3;K<=6;K++)if(test(XES(K),'XES'+K))break;
for(let n=6;n<=15&&!report.counter;n++)for(let it=0;it<16&&!report.counter;it++){let P=Array.from({length:n},()=>[BigInt(rand(20001)-10000),BigInt(rand(20001)-10000)]);test(P,'uniform'+n+'_'+it);}
for(let K=4;K<=5&&!report.counter;K++)for(let it=0;it<18&&!report.counter;it++){let P=XES(K).map(([x,y])=>[x,y]),R=BigInt(1000000+rand(100000));P=P.map(([x,y])=>[x*R+BigInt(rand(99)-49),y*R+BigInt(rand(99)-49)]);let a=1+rand(4),b=1+rand(4),c=rand(5)-2,d=rand(5)-2;if(a*b===c*d)continue;P=P.map(([x,y])=>[BigInt(a)*x+BigInt(c)*y,BigInt(d)*x+BigInt(b)*y]);test(P,'perturbedXES'+K+'_'+it);}
console.log(JSON.stringify(report,null,2));