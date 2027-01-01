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


function detInt(M){let n=M.length;if(!n)return 1n;M=M.map(r=>r.slice());let pre=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&M[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sign=-sign;}let q=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let a=M[i][j]*q-M[i][k]*M[k][j];A(a%pre===0n);M[i][j]=a/pre;}for(let i=k+1;i<n;i++)M[i][k]=0n;pre=q;}return sign*M[n-1][n-1];}
function gen(h,G,s){let r=(s-1)/2,A0=Array(h).fill(-1);G.forEach((g,i)=>{for(let j=0;j<h;j++)if(g>>j&1){A(A0[j]<0);A0[j]=i;}});A(A0.every(i=>i>=0));
 let c=A0.findIndex((g,i)=>g!==A0[(i+h-1)%h]);if(c<0)c=0;let order=Array.from({length:h},(_,i)=>(c+i)%h),groups=[];
 for(let i of order){if(!groups.length||A0[groups.at(-1)[0]]!==A0[i])groups.push([i]);else groups.at(-1).push(i);}A(groups.length===G.length);
 let V=Array(h);groups.forEach((g,j)=>g.forEach((label,l0)=>{let l=l0+1,ds=Array.from({length:r},(_,i)=>BigInt(i+1+l+1)),scale=ds.reduce((a,b)=>a*b,1n);V[label]=Array.from({length:s},(_,d)=>ds.reduce((a,z,i)=>a+BigInt(j*r+i+1)**BigInt(d)*(scale/z),0n));}));return V;
}
function witness(h,G,m,R){let codes=new Map;
 for(let s=3;s<=Math.min(h,m);s+=2){let V=gen(h,G,s),yes=0,no=0;for(let S=1;S<(1<<h);S++)if(pc(BigInt(S))===s){let allowed=G.every(g=>pc(BigInt(g&S))<s/2);let D=detInt(V.filter((_,i)=>S>>i&1));A(allowed?D>0n:D===0n);if(allowed){codes.set(S,D);yes++;}else no++;R.minors++;}
 R.cells++;R.positive+=yes;R.zero+=no;if(yes===0)R.emptyCells++;}
 return codes;
}
let R={partitions:0,actualBanks:0,actualRoots:0,rankChecks:0,cells:0,emptyCells:0,minors:0,positive:0,zero:0,matchingEdges:0,rankRoots:0},seed=0x512b7e3a;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
for(let h=3;h<=10;h++)for(let cuts=1;cuts<(1<<h);cuts++){if(pc(BigInt(cuts))<3)continue;let c=0;while(!(cuts>>c&1))c++;let G=[];for(let k=0;k<h;k++){let i=(c+k)%h;if(cuts>>i&1)G.push(0);G[G.length-1]|=1<<i;}witness(h,G,h,R);R.partitions++;}
const p=1000003;function mod(x){return Number((x%BigInt(p)+BigInt(p))%BigInt(p));}function mul(a,b){return (a*b)%p;}function inv(a){let r=1,k=p-2;while(k){if(k&1)r=mul(r,a);a=mul(a,a);k>>=1;}return r;}
function rank(M){let r=0;for(let j=0;j<(M[0]?.length||0);j++){let i=r;while(i<M.length&&M[i][j]===0)i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let k=inv(M[r][j]);for(let c=j;c<M[0].length;c++)M[r][c]=mul(M[r][c],k);for(let i=r+1;i<M.length;i++)if(M[i][j]){let k=M[i][j];for(let c=j;c<M[0].length;c++)M[i][c]=(M[i][c]-mul(k,M[r][c])+p)%p;}if(++r===M.length)break;}return r;}
function test(P,H){let h=H.length,n=P.length,CPS=Cop(P),codes=[];
 for(let x=0;x<n;x++){if(H.includes(x)){codes.push(new Map([[1<<H.indexOf(x),1n]]));continue;}
 let C=cpAngular(P,x,H,CPS),G=new Map;for(let j=0;j<h;j++){let s=C.map(c=>c>>j&1).join('');G.set(s,(G.get(s)||0)|1<<j);}codes.push(witness(h,[...G.values()],C.length,R));R.actualRoots++;}
 let own=new Int32Array(1<<h).fill(-1),seen=new Int32Array(1<<h),stamp=0,nu=0;
 function dfs(i){for(let s of codes[i].keys())if(seen[s]!==stamp){seen[s]=stamp;if(own[s]<0||dfs(own[s])){own[s]=i;return true;}}return false;}
 for(let i=0;i<n;i++){stamp++;if(dfs(i))nu++;R.matchingEdges+=codes[i].size;}
 let M=[],ok=false,maxR=0;for(let tr=0;tr<4;tr++){M=Array.from({length:1<<h},()=>Array(n).fill(0));for(let x=0;x<n;x++){let Z=Array.from({length:h},()=>1+rand(p-1));for(let [S,D]of codes[x]){let v=mod(D);for(let i=0;i<h;i++)if(S>>i&1)v=mul(v,Z[i]);M[S][x]=v;}}let z=rank(M);maxR=Math.max(maxR,z);A(z<=nu);if(z===nu){ok=true;break;}}
 A(ok,'modular rank failed');R.rankChecks++;R.rankRoots+=n;R.actualBanks++;
}
for(let K=3;K<=7;K++){let P=XES(K);test(P,hull(P));}
for(let n=7;n<=18;n++)for(let t=0;t<35;t++){let P=Array.from({length:n},()=>[BigInt(rand(10001)),BigInt(rand(10001))]).sort((a,b)=>sg(a[0]-b[0]));let gp=P.every((q,i)=>!i||q[0]>P[i-1][0]);for(let i=0;i<n&&gp;i++)for(let j=i+1;j<n&&gp;j++)for(let k=j+1;k<n;k++)if(!O(P[i],P[j],P[k]))gp=false;if(!gp)continue;let H=hull(P);if(H.length===Kcalc(P)&&H.length<=10)test(P,H);}
console.log(JSON.stringify(R,null,2));

