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


let R={banks:0,entities:0,edges:0,normalChecks:0,arcChecks:0,properArcPaths:0,properPathPairs:0,oneTurnCycles:0,cyclePairs:0,maxCycle:0,summary:[]};
function half(x,y){return y>0n||y===0n&&x>=0n?0:1;}
function polar(a,b){return half(a[0],a[1])-half(b[0],b[1])||-sg(a[0]*b[1]-a[1]*b[0]);}
function normals(P,x){let E=[],mask=0n;for(let y=0;y<P.length;y++)if(y!==x){let a=P[y][0]-P[x][0],b1=P[y][1]-P[x][1];A(a!==0n);if(a>0n)mask|=b(y);E.push([b1,-a,1,y],[-b1,a,0,y]);}E.sort(polar);let M=new Map;for(let i=0;i<E.length;i++){let e=E[i],f=E[(i+1)%E.length];if(e[2])mask|=b(e[3]);else mask&=~b(e[3]);if(e[2]&&!f[2]){let n=[-e[0]-f[0],-e[1]-f[1]];A(n[0]||n[1]);for(let j=0;j<P.length;j++)if(j!==x){let v=n[0]*(P[j][0]-P[x][0])+n[1]*(P[j][1]-P[x][1]);A(v!==0n&&((v<0n)===has(mask,j)));}M.set(mask,n);}}return M;}
function check(P){let H=hull(P),h=H.length,K=Kcalc(P),n=P.length,CP=Cop(P),Hmask=H.reduce((s,i)=>s|b(i),0n),full=(1n<<BigInt(n))-1n,E=[];
for(let x=0;x<n;x++)if(!has(Hmask,x)){let ns=normals(P,x);A(ns.size===CP[x].length);for(let cp of CP[x]){let mask=(full^cp^b(x))&Hmask,hm=H.map(i=>has(mask,i)),start=hm.findIndex((v,j)=>v&&!hm[(j+h-1)%h]),size=hm.filter(Boolean).length;A(start>=0&&size>0&&size<h);for(let j=0;j<h;j++)A(hm[(start+j)%h]===(j<size));let norm=ns.get(cp);A(norm);let val=H.map(i=>norm[0]*P[i][0]+norm[1]*P[i][1]),mx=val.reduce((a,b)=>a>b?a:b),mn=val.reduce((a,b)=>a<b?a:b);for(let j=0;j<h;j++){if(val[j]===mx)A(hm[j]);if(val[j]===mn)A(!hm[j]);}R.normalChecks++;E.push({x,cp,mask,start,size,norm});}}
const adj=(i,j)=>has(E[i].cp,E[j].x)&&has(E[j].cp,E[i].x);
let edges=E.map(()=>[]),zero=E.map(()=>0);
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(adj(i,j)&&(E[i].mask&E[j].mask)!==0n){let e=E[i],f=E[j],W=H.filter(x=>has(e.mask,x)&&has(f.mask,x)),st=H.map((x,k)=>W.includes(x)&&!W.includes(H[(k+h-1)%h])).filter(Boolean).length;A(st===1);
let d=sg(O(P[e.x],P[f.x],P[W[0]]));A(d&&W.every(z=>sg(O(P[e.x],P[f.x],P[z]))===d));let a=d<0?i:j,c=d<0?j:i;
let A1=E[a],B=E[c],pos=H.indexOf(W[0]),l=v=>-((pos-v.start+h)%h);A(l(A1)<=l(B)&&l(A1)+A1.size<=l(B)+B.size);let shift=(B.start-A1.start+h)%h;A(shift===l(B)-l(A1));A(A1.norm[0]*B.norm[1]-A1.norm[1]*B.norm[0]>0n);R.edges++;edges[a].push([c,shift]);if(!shift)zero[c]++;}
let order=E.map((_,i)=>i).filter(i=>zero[i]===0);for(let j=0;j<order.length;j++)for(let [k,d] of edges[order[j]])if(!d&&--zero[k]===0)order.push(k);A(order.length===E.length);
let L=E.length;
for(let l=0;l<h;l++)for(let len=1;len<h;len++){let mask=Array.from({length:len},(_,i)=>H[(l+i)%h]).reduce((s,i)=>s|b(i),0n),D=E.map(e=>(e.mask&mask)===e.mask?1:0),pr=E.map(()=>-1);
let a=H[(l+h-1)%h],nx=H[(H.indexOf(a)+1)%h],pv=H[(H.indexOf(a)+h-1)%h],tt=x=>O(P[a],P[nx],P[x])+O(P[a],P[x],P[pv]),uu=x=>O(P[a],P[nx],P[x]);
let ord=E.map((_,i)=>i).filter(i=>D[i]).sort((i,j)=>sg(uu(E[i].x)*tt(E[j].x)-uu(E[j].x)*tt(E[i].x)));
for(let i of ord)for(let[j,d]of edges[i])if(D[j]){A(uu(E[i].x)*tt(E[j].x)<uu(E[j].x)*tt(E[i].x));if(D[i]+1>D[j]){D[j]=D[i]+1;pr[j]=i;}}
let max=Math.max(0,...D);A(max<=len+K-h);if(max){let path=[];for(let i=D.indexOf(max);i>=0;i=pr[i])path.push(i);A(path.length===max);for(let i=0;i<path.length;i++)for(let j=i+1;j<path.length;j++){A(adj(path[i],path[j]));R.properPathPairs++;}R.properArcPaths++;}R.arcChecks++;}
for(let s=0;s<L;s++){
 let D=Array.from({length:h+1},()=>Array(L).fill(-100000)),pr=Array.from({length:h+1},()=>Array(L).fill(null));D[0][s]=0;
 for(let t=0;t<=h;t++)for(let i of order)if(D[t][i]>=0)for(let[j,d]of edges[i])if(t+d<=h&&D[t][i]+1>D[t+d][j]){D[t+d][j]=D[t][i]+1;pr[t+d][j]=[t,i];}
 let tlen=D[h][s];if(tlen<0)continue;A(tlen<=K);let path=[],t=h,i=s;while(t!==0||i!==s){let x=pr[t][i];A(x);path.push(i);[t,i]=x;}path.reverse();A(path.length===tlen&&path.at(-1)===s&&new Set(path.map(i=>E[i].x)).size===path.length);
 let wraps=0,step=0;for(let i=0;i<path.length;i++){let a=path[i],b1=path[(i+1)%path.length];step+=edges[a].find(([j])=>j===b1)[1];if(polar(E[a].norm,E[b1].norm)>0)wraps++;for(let j=i+1;j<path.length;j++){A(adj(a,path[j]));R.cyclePairs++;}}A(step===h&&wraps===1);R.oneTurnCycles++;R.maxCycle=Math.max(R.maxCycle,tlen);
}
R.banks++;R.entities+=L;R.summary.push({n,h,K,entities:L});
}
for(let K=3;K<=6;K++)check(XES(K));
let seed=719;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
for(let n=6;n<=13;n++)for(let rep=0;rep<7;rep++){let P;for(let z=0;;z++){A(z<10000);P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rng(100000))]);let good=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!O(P[i],P[j],P[k]))good=false;if(good)break;}check(P);}
for(let h=3;h<=6;h++)for(let m=4;m<=10;m+=2)for(let rep=0;rep<2;rep++){let P=[];for(let i=0;i<h;i++){let t=2*Math.PI*(i+.137)/h;P.push([BigInt(Math.round(1000000*Math.cos(t))+rng(100)),BigInt(Math.round(1000000*Math.sin(t))+rng(100))]);}for(let i=0;i<m;i++){let t=2*Math.PI*(i+.289+rep*.03)/m,r=150000+(rep%2)*50000+(i%2?1000:0);P.push([BigInt(Math.round(r*Math.cos(t))+rng(100)),BigInt(Math.round(r*Math.sin(t))+rng(100))]);}P=P.map(([x,y])=>[x*10000000n+y,y]).sort((a,b)=>sg(a[0]-b[0]));check(P);}
console.log(JSON.stringify(R,null,2));