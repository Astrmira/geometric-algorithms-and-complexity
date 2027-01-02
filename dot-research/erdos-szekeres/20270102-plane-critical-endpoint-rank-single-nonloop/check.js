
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

function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
function upsets(P,r,O,I){let n=P.length,U=[],up=P.map((v,x)=>P.reduce((m,w,y)=>I[r][y]>=I[r][x]&&I[(r+1)%3][y]<=I[(r+1)%3][x]?m|(1<<y):m,0));
 for(let m=0;m<1<<n;m++){let z=0;for(let x=0;x<n;x++)if(m>>x&1)z|=up[x];if(z!==m)continue;let H=Array(n).fill(0);for(let i=0;i<n;i++){let x=O[r][i];if(!(m>>x&1))continue;H[x]=1;for(let j=0;j<i;j++){let y=O[r][j];if((m>>y&1)&&I[(r+1)%3][y]<I[(r+1)%3][x])H[x]=Math.max(H[x],1+H[y]);}}U.push([m,Math.max(...H)]);}
 return {U,up};
}
let Q={endpointBanks:0,endpointSlots:0,endpointRoles:0,residualBanks:0,residualRoles:0,upsets:0,exactTwo:0,larger:0,maxMin:0,mobius:null};
for(let z=0;z<5000;z++){
 let n=2+rand(12),P=stock(n),W=[0,1,2].map(()=>Array.from({length:n},()=>rand(6))),{E,O,I}=arcs(P,W);Q.endpointBanks++;
 for(let r=0;r<3;r++){let A=E[r].slice().sort((x,y)=>x[1]-y[1]||x[0]-y[0]),labels=[];for(let e of A)for(let k=0;k<e[2];k++)labels.push(e);let H=Array(n).fill(0);
 for(let i=0;i<n;i++){let x=O[r][i];H[x]=W[r][x];for(let j=0;j<i;j++){let y=O[r][j];if(I[(r+1)%3][y]<I[(r+1)%3][x])H[x]=Math.max(H[x],W[r][x]+H[y]);}
 for(let k=H[x]-W[r][x];k<H[x];k++){let e=labels[k],y=e[4];if(I[r][y]<I[r][x]||I[(r+1)%3][y]>I[(r+1)%3][x])throw Error("endpoint");Q.endpointSlots++;}}
 Q.endpointRoles++;}
}
for(let z=0;z<5000;z++){
 let n=2+rand(10),P=stock(n),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I}=arcs(P,W);Q.residualBanks++;
 for(let r=0;r<3;r++){let A=E[r],B=A.filter(e=>e[3]!==e[4]);if(B.length!==1)continue;let loop=A.filter(e=>e[3]===e[4]).reduce((m,e)=>m|(1<<e[3]),0),{U,up}=upsets(P,r,O,I),star=(1<<n)-1;
 for(let [m,ell] of U){let f=ell-pop(m&loop);if(f===1)star&=m;else if(f!==0)throw Error("defect");}
 let C=P.map((p,x)=>x).filter(x=>(star>>x&1)&&!P.some((p,y)=>y!==x&&(star>>y&1)&&(up[y]>>x&1)));
 if(C.some(x=>loop>>x&1)||C.length!==pop(star&loop)+1||!C.includes(B[0][3])||!C.includes(B[0][4]))throw Error("minimal boundary");
 for(let [m,ell] of U){if(ell!==pop(m&loop)+((m&star)===star))throw Error("unanimity");Q.upsets++;}
 Q.residualRoles++;Q.maxMin=Math.max(Q.maxMin,C.length);if(C.length===2)Q.exactTwo++;else Q.larger++;}
}
let P=[[65719,72978],[1570,33097],[30510,92411],[95196,67830]],W=[0,1,2].map(()=>P.map(()=>1)),{E,O,I}=arcs(P,W),r=2,{U}=upsets(P,r,O,I);U.sort((x,y)=>pop(x[0])-pop(y[0])||x[0]-y[0]);let M=[];for(let [m,ell] of U){let h=ell-M.filter(v=>(v[0]&m)===v[0]).reduce((s,v)=>s+v[1],0);M.push([m,h]);}if(M.find(v=>v[0]===15)[1]!==-1)throw Error("Mobius");Q.mobius=M;console.log(JSON.stringify(Q,null,2));