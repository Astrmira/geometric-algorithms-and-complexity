'use strict';
const A=(v,m)=>{if(!v)throw Error(m||'check failed')};
const P=[[60,48],[82,61],[64,45],[95,87],[15,5],[97,33]],o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)A(o(P[i],P[j],P[k])!==0);
let C=[];for(let i=0;i<6;i++){let S=new Set;for(let j=0;j<6;j++)if(j!==i){let a=0,b=0;for(let k=0;k<6;k++)if(k!==i){let w=o(P[i],P[j],P[k]);if(w>=0)a|=1<<k;if(w<=0)b|=1<<k;}S.add(a);S.add(b);}for(let m of S)if(![...S].some(n=>m!==n&&(m&n)===m))C.push([i,m]);}
A(JSON.stringify(C)===JSON.stringify([[0,54],[0,46],[0,24],[1,53],[1,29],[1,40],[2,43],[2,27],[2,48],[3,55],[4,47],[5,31]]));
const adj=(i,j)=>Boolean((C[i][1]>>C[j][0]&1)&&(C[j][1]>>C[i][0]&1));
let K=0;for(let m=0;m<2**C.length;m++){let S=C.map((x,i)=>i).filter(i=>m>>i&1);if(S.length>K&&S.every(i=>S.every(j=>i===j||adj(i,j))))K=S.length;}A(K===4);
let e1=[1,0,0,0],e2=[0,1,0,0],e3=[0,0,1,0],e4=[0,0,0,1],add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let u=[e4,e4,e4,e1,e4,e3,e2,e3,e1,e1,e2,e3],v=[e4,add(e2,e4),e4,e1,e3,add(e2,e4),e2,e3,add(e1,e4),e1,e2,e3];
let order=[3,4,5,0,1,2],pos=P.map((p,i)=>order.indexOf(i));
let U=[[e4],u.slice(3,6),u.slice(6,9),[e1],[e2],[e3]],V=[[e4],v.slice(3,6),v.slice(6,9),[e1],[e2],[e3]];
function det(M){if(!M.length)return 1;return M[0].reduce((s,x,i)=>s+(i%2?-1:1)*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);}
function rank(M){if(!M.length)return 0;let r=0,Q=M.map(x=>[...x]);for(let j=0;j<Q[0].length&&r<Q.length;j++){let i=Q.findIndex((x,k)=>k>=r&&x[j]!==0);if(i<0)continue;[Q[i],Q[r]]=[Q[r],Q[i]];for(let k=r+1;k<Q.length;k++)if(Q[k][j]){let a=Q[r][j],b=Q[k][j];Q[k]=Q[k].map((x,l)=>a*x-b*Q[r][l]);}r++;}return r;}
let edgeChecks=0;for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++)if(pos[C[i][0]]<pos[C[j][0]]&&adj(i,j)){A(dot(u[i],v[j])===0);edgeChecks++;}
let majorityChecks=0;for(let x=0;x<6;x++){let J=C.map((c,i)=>i).filter(i=>C[i][0]===x),k=U[x].length,m=J.length,h=(m+1)/2;A(k===V[x].length&&k%2===1&&rank(U[x])===k&&rank(V[x])===k);for(let i=0;i<m;i++){let I=Array.from({length:h},(_,j)=>J[(i+j)%m]);for(let [W,a] of [[U[x],u],[V[x],v]]){let B=I.map(i=>a[i]);let d=k+rank(B)-rank([...W,...B]);A(2*d>k);majorityChecks++;}}}
let H=order.map(x=>order.map(y=>U[x].length===V[y].length?det(U[x].map(a=>V[y].map(b=>dot(a,b)))):0));for(let i=0;i<6;i++)for(let j=i;j<6;j++)A(i===j?H[i][j]!==0:H[i][j]===0);
console.log(JSON.stringify({K,C,u,v,order,grade:U.map(x=>x.length),H,edgeChecks,majorityChecks},null,2));