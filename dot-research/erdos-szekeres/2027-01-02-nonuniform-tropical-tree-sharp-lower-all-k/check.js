'use strict';const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
function split(A,B,i,j){return A.map((x,z)=>Math.max(x,B[z],A[z|1<<i]+B[z|1<<j]));}
function f(T,G){if(T===0)return G;let [i,j,L,R]=T;return split(f(L,G),f(R,G),i,j);}
function phi(g,a){let[x,y,z]=a;return x*y*z+g*(x*y+x*z+y*z)+g*(g-1)/2*(x+y+z)+g*(g-1)*(g-2)/6;}
function codes(C,P){let sets=P.map(x=>x.concat(C)),R=new Map;for(let x of sets[0])for(let y of sets[1])if(y!==x)for(let z of sets[2])if(z!==x&&z!==y){let a=[x,y,z],k=a.slice().sort((a,b)=>a-b).join();if(!R.has(k))R.set(k,a);}A(R.size===phi(C.length,P.map(x=>x.length)));return R;}
let metrics={nodes:0,leaf:0,splitCodes:0,converted:0,portChecks:0};
function tree(C,P){P=P.map(x=>x.slice());C=C.slice();let R=codes(C,P),n=R.size;A(n>0);metrics.nodes++;if(n===1){metrics.leaf++;return {T:0,roles:[...R.values()][0],H:R};}
 let g=C.length,d=P.map((x,i)=>x.length?i:-1).filter(x=>x>=0),i,j,k,l,q;
 if(g===1&&d.length===2){let k=3-d[0]-d[1];P[k].push(C[0]);C=[];g=0;metrics.converted++;}
 if(g===2&&d.length===1){let k=[0,1,2].filter(x=>x!==d[0]);P[k[0]].push(C[0]);P[k[1]].push(C[1]);C=[];g=0;metrics.converted++;}
 if(g===0){k=P.findIndex(x=>x.length>1);A(k>=0);[i,j]=[0,1,2].filter(x=>x!==k);l=0;q=1;}else if(d.length===0){A(g>=4);i=0;j=1;k=2;l=2;q=0;}else if(d.length===1){A(g>=3);i=d[0];j=[0,1,2].find(x=>x!==i);k=3-i-j;l=2;q=0;}else{A(d.length===2&&g>=2);[i,j]=d;k=3-i-j;l=1;q=0;}
 let CL=C.slice(0,l),CR=C.slice(l),PL=P.map(x=>x.slice()),PR=P.map(x=>x.slice());PL[i].push(...CR);PR[j].push(...CL);PL[k]=P[k].slice(0,q);PR[k]=P[k].slice(q);
 let RL=codes(CL,PL),RR=codes(CR,PR);A(RL.size&&RR.size&&RL.size+RR.size===n,'partition size');for(let x of RL.keys()){A(R.has(x)&&!RR.has(x));metrics.splitCodes++;}for(let x of RR.keys()){A(R.has(x));metrics.splitCodes++;}
 let A0=tree(CL,PL),B0=tree(CR,PR);for(let u of A0.H.values())for(let v of B0.H.values()){for(let a=0;a<3;a++)if(a!==i)for(let b=0;b<3;b++)if(b!==j){A(u[a]!==v[b],'port color');metrics.portChecks++;}}
 let H=new Map([...A0.H,...B0.H]);return {T:[i,j,A0.T,B0.T],H};}
function count(T){return T===0?1:count(T[2])+count(T[3]);}
function depth(T){return T===0?0:1+Math.max(depth(T[2]),depth(T[3]));}
const sg=x=>x>0n?1:x<0n?-1:0;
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

function embed(T,path=[]){if(T===0)return [{z:[0n,0n,0n],path}];let [i,j,L,R]=T,k=3-i-j,A0=embed(L,path.concat([[i,j,0]])),B=embed(R,path.concat([[i,j,1]])),D=1n;for(let {z:a} of A0)for(let {z:b} of B){let d=1n+(b[k]-b[i])-(a[k]-a[i]),e=1n+(b[j]-b[k])-(a[j]-a[k]);if(d>D)D=d;if(e>D)D=e;}return A0.concat(B.map(x=>({...x,z:x.z.map((z,s)=>z+(s===i?D:s===j?-D:0n))}))); }
function clas(a,b){let r=a.path.findIndex((p,i)=>p[2]!==b.path[i]?.[2]);A(r>=0);let [i,j,s]=a.path[r];return s===0?i:j;}
let seed=0x4bc1e735;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function real(T,K){let P0=embed(T),n=P0.length,exp=0n,pairs=0,checks=0,gp=0;let base=P0.map(({z})=>{let m=z.reduce((s,x)=>x<s?x:s,z[0]);return z.map(x=>{let y=x-m;if(y>exp)exp=y;return 32n**y;});});
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let d=P0[j].z.map((x,k)=>x-P0[i].z[k]),C=[0,1,2].sort((a,b)=>sg(d[b]-d[a]));A(d[C[0]]>d[C[1]]&&d[C[1]]>d[C[2]]&&C[0]===clas(P0[i],P0[j]));pairs++;}
 let P;for(let t=0;;t++){P=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].concat(base.map(v=>v.map(x=>x*BigInt(1000+rand(1000)))));let good=true;for(let i=0;i<P.length&&good;i++)for(let j=i+1;j<P.length&&good;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){good=false;break;}if(good)break;A(t<1000);}
 gp=P.length*(P.length-1)*(P.length-2)/6;
 for(let i=3;i<P.length;i++){let a=P[i];for(let j=0;j<P.length;j++)if(i!==j){let b=P[j],c=j<3?j:clas(P0[i-3],P0[j-3]);for(let k=0;k<3;k++)if(k!==c){A(4n*b[k]*a[c]<b[c]*a[k],'pair margin');checks++;}}}
 let Q=P.map(v=>[v[1],v[2],v[0]+v[1]+v[2]]),S;for(let t=0n;;t++){S=Q.map(([x,y,w])=>[x+t*y,y,w]).sort(px);if(S.every((p,i)=>i===0||px(S[i-1],p)!==0))break;}
 A(hull(S).length===3&&Kcalc(S)===K,'actual K');
 return {K,n,exp:Number(exp),pairs,checks,gp};}

let rows=[],physRows=[];for(let K=3;K<=22;K++){let P=tree(Array.from({length:K},(_,i)=>i),[[],[],[]]),F=f(P.T,[1,1,1,1,1,1,1,0]),G=f(P.T,[3,2,2,1,2,1,1,0]),N=count(P.T),target=K*(K-1)*(K-2)/6;
 A(N===target&&P.H.size===N);A(G[0]===K&&Math.max(...F.map((z,B)=>z+pc(B)))===K,'capacity');rows.push({K,N,depth:depth(P.T),F,G});if(K<=9)physRows.push(real(P.T,K));}

const leaf=0, node=(i,j,L,R)=>[i,j,L,R];
function chain(m,k){if(m===1)return 0;let [i,j]=[0,1,2].filter(i=>i!==k);return node(i,j,0,chain(m-1,k));}
function augChain(m,k,l){let [i,j]=[0,1,2].filter(i=>i!==k),[a,b]=[0,1,2].filter(i=>i!==l);return node(i,j,node(a,b,0,0),chain(m-1,k));}
function grid(a,b){if(a===1)return chain(b,1);return node(1,2,chain(b,1),grid(a-1,b));}
function augGrid(a,b){A(a>=3);return node(1,2,chain(b+1,1),grid(a-1,b));}
function cascade(a,b){return a===2?grid(a,b):node(0,1,augGrid(a,b),cascade(a-1,b+1));}
function exact(K){if(K===3)return 0;let m=K-2,L=augChain(m,0,1);if(K===4)return node(0,1,L,chain(m,1));return node(0,1,L,node(1,0,augChain(m,1,0),cascade(m-1,2)));}
let augRows=[],augPhysical=[];for(let K=3;K<=25;K++){let T=exact(K),F=f(T,[1,1,1,1,1,1,1,0]),N=count(T),target=K*(K-1)*(K-2)/6+K-3;A(N===target);A(Math.max(...F.map((x,B)=>x+pc(B)))===K);if(K>3)A(F.every((z,B)=>z===(B===7?0:K-pc(B))),'saturated');augRows.push({K,N,depth:depth(T),F});if(K<=9)augPhysical.push(real(T,K));}
console.log(JSON.stringify({metrics,rows,physical:physRows,augRows,augPhysical},null,2));