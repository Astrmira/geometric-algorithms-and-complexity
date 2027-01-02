
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function maxChain(U,r,S,w){let o=U.slice().sort((x,y)=>S[x][r]-S[y][r]),H=[];for(let i=0;i<o.length;i++){H[i]=w[o[i]];for(let j=0;j<i;j++)if(S[o[j]][(r+1)%3]<S[o[i]][(r+1)%3])H[i]=Math.max(H[i],w[o[i]]+H[j]);}return Math.max(0,...H);}
function assess(P,W,r,allocate){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),{E,O,I,T}=arcs(P,W),p=(r+2)%3,q=(r+1)%3,A=E[r].slice().sort((x,y)=>x[1]-y[1]||x[0]-y[0]),labels=[],H=Array(n).fill(0);
 for(let e of A)for(let k=0;k<e[2];k++)labels.push(e);let G=labels.map(()=>[]);
 for(let i=0;i<n;i++){let x=O[r][i];H[x]=W[r][x];for(let j=0;j<i;j++){let y=O[r][j];if(I[q][y]<I[q][x])H[x]=Math.max(H[x],W[r][x]+H[y]);}for(let k=H[x]-W[r][x];k<H[x];k++){let e=labels[k];if(I[r][e[4]]<I[r][x]||I[q][e[4]]>I[q][x])throw Error("endpoint");G[k].push(x);}}
 let simple=true,uniform=true,adaptive=true,late=0,slotcount=0,assigned=0,charged=0,fail=[];
 let got=Array(n).fill(0);
 for(let i=0;i<labels.length;i++){
 let f=labels[i],D=S[f[3]][r],A0=S[f[4]][q],c0=-D-A0,B=G[i].filter(x=>S[x][r]>D),early=G[i].filter(x=>S[x][r]<=D&&S[x][p]<c0),Pxy=P.map((p,x)=>x).filter(x=>S[x][r]<=D&&S[x][p]>=c0);
 if(B.length){late++;let M=maxChain(B,p,S,W[p]);if(M>W[p][f[3]])simple=false;
 let Emax=Math.max(-Infinity,...early.map(x=>S[x][r])),z=maxChain(Pxy.filter(x=>S[x][r]>Emax),p,S,W[p]);if(M>z)uniform=false;
 if(M>maxChain(Pxy,p,S,W[p])){adaptive=false;fail.push([i,-1,M,maxChain(Pxy,p,S,W[p])]);}
 for(let x of early){let l=maxChain(B.filter(y=>S[y][p]>S[x][p]),p,S,W[p]),q=maxChain(Pxy.filter(y=>S[y][r]>S[x][r]),p,S,W[p]);if(l>q){adaptive=false;fail.push([i,x,l,q]);}}
 }
 if(!adaptive||!allocate)continue;
 let F=E[p].filter(e=>S[e[4]][r]<=D).map(e=>({e,cap:Math.min(S[e[3]][p],-A0-S[e[4]][r])})).sort((x,y)=>y.cap-x.cap),L=[];
 for(let x of F)for(let k=0;k<x.e[2];k++)L.push(x);let Bdy=L.map(()=>[]),o=G[i].slice().sort((x,y)=>I[p][y]-I[p][x]),J=Array(n).fill(0);
 for(let k=0;k<o.length;k++){let x=o[k];J[x]=W[p][x];for(let l=0;l<k;l++){let y=o[l];if(I[r][y]>I[r][x])J[x]=Math.max(J[x],W[p][x]+J[y]);}let c=Math.max(S[x][p],-S[x][q]-D),available=L.filter(v=>v.cap>=c).length;if(J[x]>available)throw Error("proxy capacity proof failure");for(let k=J[x]-W[p][x];k<J[x];k++){Bdy[k].push(x);got[x]++;}}
 for(let j=0;j<Bdy.length;j++){let e=L[j].e,c1=S[e[3]][p],d1=S[e[4]][r],a=Math.max(A0,-c1-D),c=Math.min(c1,-A0-d1),C=Bdy[j].slice().sort((x,y)=>I[q][x]-I[q][y]);if(C.some((x,i)=>S[x][q]<a||S[x][p]>c||i&&I[p][x]<=I[p][C[i-1]]))throw Error("chain allocation");slotcount++;charged+=C.reduce((a,x)=>a+W[q][x],0);assigned+=C.length;}
 }
 if(adaptive&&allocate){if(got.some((v,x)=>v!==W[r][x]*W[p][x]))throw Error("root quota");let own=P.reduce((a,p,x)=>a+W[0][x]*W[1][x]*W[2][x],0),actual=cells(planeBoxes(P,O,T)).size;if(charged!==own||actual<own)throw Error("quota");}
 return {all:E[r].every(e=>e[3]===e[4]),simple,uniform,adaptive,late,slotcount,assigned,charged,fail};
}
let Q={banks:0,allLoop:0,simple:0,uniform:0,adaptive:0,unit:0,adaptiveNew:0,eligibleRoles:0,late:0,slotcount:0,assigned:0,charged:0,counter:null};
for(let t=0;t<5000;t++){
 let n=3+rand(20),P=stock(n),W=[0,1,2].map(()=>P.map(()=>t%2?1:rand(5))),A=[0,1,2].map(r=>assess(P,W,r,true));Q.banks++;Q.unit+=t%2;if(A.some(o=>o.all))Q.allLoop++;for(let k of ["simple","uniform","adaptive"])if(A.some(v=>v[k]))Q[k]++;if(A.some(v=>v.adaptive)&&!A.some(v=>v.simple))Q.adaptiveNew++;
 for(let v of A)if(v.adaptive){Q.eligibleRoles++;for(let k of ["late","slotcount","assigned","charged"])Q[k]+=v[k];}
 if(!A.some(v=>v.adaptive)&&!Q.counter)Q.counter={P,W,fail:A.map(v=>v.fail)};
}
console.log(JSON.stringify(Q,null,2));