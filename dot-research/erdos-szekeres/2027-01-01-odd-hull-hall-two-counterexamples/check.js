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



function GP(P){let n=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){A(O(P[i],P[j],P[k])!==0n);n++;}return n;}
function allConvex(P){let K=0,C={};for(let m=1;m<(1<<P.length);m++){let Q=P.filter((_,j)=>m>>j&1);if(Q.length<3||hull(Q).length===Q.length){K=Math.max(K,Q.length);C[Q.length]=(C[Q.length]||0)+1;}}return {K,C};}
function candidates(P,H,U,strong){let cp=Cop(P),rows=[],V=new Set;
for(let x of U){let allowed=[],cnt=cp[x].length;for(let m=1;m<(1<<H.length);m++){let Q=H.filter((_,j)=>m>>j&1).map(j=>P[j]);if(Q.length<3||Q.length%2===0||Q.length>cnt)continue;
 let good=strong?Cop(Q.concat([P[x]])).at(-1).length===Q.length:hull(Q.concat([P[x]])).length===Q.length;
 if(good){allowed.push(m);V.add(m);}
 }rows.push({x,m:cnt,allowed});}A(V.size<U.length);return {rows,union:[...V].sort((a,b)=>a-b)};}
function check(P,U,strong){let H=hull(P),GPchecks=GP(P),{K,C}=allConvex(P);A(H.length===K&&U.every(x=>!H.includes(x)));return {P:P.map(p=>p.map(String)),H,K,GPchecks,convexCounts:C,...candidates(P,H,U,strong)};}
let strong=check(XES(5),[5,6,7,8,9],true);A(strong.H.join(',')==='0,4,10,14,15'&&strong.K===5&&strong.union.join(',')==='13,14,21,22');
let weak=check([[-6,0],[0,-6],[6,0],[0,6],[1,-1],[2,-3],[3,-2]].map(p=>p.map(BigInt)),[4,5,6],false);A(weak.H.join(',')==='0,1,2,3'&&weak.K===4&&weak.union.join(',')==='7,14');console.log(JSON.stringify({strong,weak},null,2));
