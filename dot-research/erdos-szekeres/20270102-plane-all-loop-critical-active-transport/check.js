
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

function rotate(P,W,r){let k=(r+1)%3,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]);return {P:S.map(v=>[v[k],-v[(k+2)%3]]),W:[W[k],W[(k+1)%3],W[(k+2)%3]]};}
function test(P,W){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),{E,O,I,T}=arcs(P,W),all=E[2].every(e=>e[3]===e[4]);if(!all)throw Error("not loop");
 let clones=[];for(let i=0;i<n;i++)for(let k=0;k<W[2][i];k++)clones.push(i);
 let terminal=[];for(let j=0;j<E[2].length;j++)for(let k=0;k<E[2][j][2];k++)terminal.push(j);
 let m=clones.length,A=clones.map(x=>{let q=[];for(let i=0;i<m;i++){let y=clones[i];if(I[2][x]<I[2][y]&&I[0][x]>I[0][y])q.push(i);}for(let j=0;j<terminal.length;j++){let e=E[2][terminal[j]];if(e[0]>=I[2][x]&&e[1]<=I[0][x])q.push(m+j);}return q;}),M=Array(m+terminal.length).fill(-1),out=Array(m).fill(-1);
 function go(i,H){for(let j of A[i])if(!H.has(j)){H.add(j);if(M[j]<0||go(M[j],H)){M[j]=i;out[i]=j;return true;}}return false;}
 for(let i=0;i<m;i++)if(!go(i,new Set))throw Error("endpoint matching");
 let G=Array.from({length:terminal.length},()=>[]),chains=0;
 for(let i=0;i<m;i++)if(M[i]<0){let k=i,C=[];while(k<m){C.push(clones[k]);k=out[k];}let j=k-m;G[j]=C;chains++;for(let x of C){let e=E[2][terminal[j]];if(e[0]<I[2][x]||e[1]>I[0][x])throw Error("terminal activity");}}
 if(G.reduce((a,b)=>a+b.length,0)!==m)throw Error("clone coverage");
 let seen=Array(n).fill(0),charge=0,slots=0,maxGroup=0,paths=0;
 for(let j=0;j<G.length;j++){
 let C=G[j],f=E[2][terminal[j]],D=S[f[3]][2],A0=S[f[4]][0],F=E[1].map((e,k)=>({e,k,cap:Math.min(S[e[3]][1],-A0-S[e[4]][2]),valid:S[e[4]][2]<=D})).filter(v=>v.valid).sort((x,y)=>y.cap-x.cap),labels=[];
 for(let v of F)for(let w=0;w<v.e[2];w++)labels.push(v);
 let Pairs=Array.from({length:labels.length},()=>[]),H=Array(n).fill(0),o=C.slice().sort((x,y)=>I[1][y]-I[1][x]);
 for(let i=0;i<o.length;i++){let x=o[i],w=W[1][x];H[x]=w;for(let k=0;k<i;k++)if(I[2][o[k]]>I[2][x])H[x]=Math.max(H[x],w+H[o[k]]);
  let L=labels.filter(v=>v.cap>=S[x][1]).length;if(H[x]>L)throw Error("partner capacity");
  for(let s=H[x]-w;s<H[x];s++){Pairs[s].push(x);seen[x]++;}
 }
 for(let k=0;k<Pairs.length;k++){let R=Pairs[k].slice().sort((x,y)=>I[0][x]-I[0][y]),e=labels[k].e,al=A0,dh=D,ch=S[e[3]][1],dl=S[e[4]][2],a=al,c=ch,d=-a-c;if(d<dl)c=-a-dl;else if(d>dh)a=-c-dh;
 if(R.some((x,i)=>S[x][0]<a||S[x][1]>c||i&&I[1][x]<=I[1][R[i-1]]))throw Error("pair assignment");
 let w=R.reduce((a,x)=>a+W[0][x],0);charge+=w;slots++;paths+=R.length>0;maxGroup=Math.max(maxGroup,R.length);}
 }
 let own=P.reduce((sum,v,x)=>sum+W[0][x]*W[1][x]*W[2][x],0),actual=cells(planeBoxes(P,O,T)).size;
 if(seen.some((v,x)=>v!==W[1][x]*W[2][x])||charge!==own||actual<own)throw Error("count");
 return {own,actual,clones:m,terminals:terminal.length,chains,slots,paths,maxGroup,assigned:seen.reduce((a,b)=>a+b,0)};
}
let Q={banks:0,stocks:0,roles:0,invertedLoops:0,zeroWeights:0,own:0,actual:0,clones:0,terminals:0,chains:0,slots:0,paths:0,maxGroup:0,assigned:0};
for(let t=0;t<3500;t++){let n=1+rand(12),P=stock(n),W=[0,1,2].map(()=>Array.from({length:n},()=>t%3===0?1:t%3===1?rand(5):1+rand(4))),{E}=arcs(P,W);Q.banks++;let used=false;
 for(let r=0;r<3;r++)if(E[r].every(e=>e[3]===e[4])){if(!used){used=true;Q.stocks++;}let b=rotate(P,W,r),z=test(b.P,b.W);Q.roles++;if(E[r].some((e,i)=>i&&e[1]<E[r][i-1][1]))Q.invertedLoops++;if(W.some(v=>v.includes(0)))Q.zeroWeights++;for(let k of Object.keys(z))Q[k]=k==="maxGroup"?Math.max(Q[k],z[k]):Q[k]+z[k];}
}
console.log(JSON.stringify(Q,null,2));