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

function phase(P,H,x,CP){let C=cpAngular(P,x,H,CP),m=C.length,G=new Map;for(let j=0;j<H.length;j++){let s=C.map(c=>c>>j&1).join('');G.set(s,(G.get(s)||0)|1<<j);}return {m,g:[...G.values()].sort((a,b)=>a-b)};}
function words(a,b,w=''){return !a?[w+'L'.repeat(b)]:!b?[w+'R'.repeat(a)]:words(a-1,b,w+'R').concat(words(a,b-1,w+'L'));}
let result={classicalBanks:0,codes:0,phaseChecks:0,hereditaryBanks:0,hereditaryRoots:0,coarseningChecks:0,classical:[]};
let rng=0x823a54df;function rand(k){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%k;}
for(let K=2;K<=9;K++){let P=XES(K),H=hull(P),CP=Cop(P),W=[];for(let a=0;a<K;a++)for(let w of words(a,K-1-a))W.push([a,w]);A(W.length===P.length&&H.length===K);let cache=[],used=new Set,grades={};
 for(let x=0;x<P.length;x++){let [a,w]=W[x],q=0,r=0,s=0,M=1<<a;for(let i=0;i<w.length;i++){if(w[i]==='R')q++;else r++;
 if(w[i]==='R'&&w[i+1]==='L'){s++;M|=1<<(q-1);M|=1<<(a+r+1);}}
 A(q===a&&r===K-1-a);A(!used.has(M));used.add(M);A(pc(BigInt(M))===2*s+1&&CP[x].length===2*s+1);
 if(!s)A(x===H[a]);else{A(!H.includes(x));let z=phase(P,H,x,CP);cache[x]=z;let L=(1<<a)-1,R=((1<<K)-1)^((1<<(a+1))-1);A(z.g.join(',')===[L,1<<a,R].sort((u,v)=>u-v).join(','));A(z.g.every(c=>pc(BigInt(c&M))<=s));result.phaseChecks+=3;}
 grades[2*s+1]=(grades[2*s+1]||0)+1;result.codes++;
 }
 A(used.size===1<<(K-1));result.classicalBanks++;result.classical.push({K,grades});
 if(K>=4&&K<=8)for(let it=0;it<10;it++){let I=P.map((_,i)=>i).filter(i=>H.includes(i)||rand(2)),Q=I.map(i=>P[i]),QH=H.map(h=>I.indexOf(h)),QC=Cop(Q);result.hereditaryBanks++;
 for(let i=0;i<I.length;i++)if(!QH.includes(i)){let a=cache[I[i]],b=phase(Q,QH,i,QC);A(b.m<=a.m);for(let x of a.g){A(b.g.some(y=>(x&y)===x));result.coarseningChecks++;}result.hereditaryRoots++;}
 }
}
console.log(JSON.stringify(result,null,2));

