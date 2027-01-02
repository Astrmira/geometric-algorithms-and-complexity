
function ranks0(P){let n=P.length,b=Array(n).fill(1),g=Array(n).fill(1),H=[];for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(P[i]>P[j])b[i]=Math.max(b[i],1+b[j]);else g[i]=Math.max(g[i],1+g[j]);for(let i=0;i<n;i++)for(let q=0;q<g[i];q++)H[q]=Math.max(H[q]||0,b[i]);return {b,g,H,N:H.reduce((a,b)=>a+b,0)};}
function cells(H){return H.flatMap((w,q)=>Array.from({length:w},(_,p)=>[p+1,q+1]));}
function less(a,b,t){return t===0?a[0]>=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]):a[0]<=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]);}
function order(C,t,seq){let n=C.length,P=C.map((a,i)=>new Set(C.map((b,j)=>less(b,a,t)?j:-1).filter(j=>j>=0)));for(let i=1;i<seq.length;i++)P[seq[i]].add(seq[i-1]);let M=new Set,O=[];while(O.length<n){let j=P.findIndex((A,i)=>!M.has(i)&&[...A].every(x=>M.has(x)));if(j<0)throw Error('cycle');M.add(j);O.push(j);}return O;}
function count(C,t){let n=C.length,P=C.map(a=>C.reduce((z,b,j)=>z+(less(b,a,t)?2**j:0),0)),F=Array(1<<n).fill(0);F[0]=1;for(let m=0;m<1<<n;m++)if(F[m])for(let i=0;i<n;i++)if(!(m>>i&1)&&(P[i]&m)===P[i])F[m|1<<i]+=F[m];return F.at(-1);}
function shapes(n,k=n){if(!n)return [[]];let A=[];for(let w=Math.min(n,k);w>=1;w--)for(let t of shapes(n-w,w))A.push([w,...t]);return A;}

function rk(P,mix){let n=P.length,b=Array(n).fill(1),g=Array(n).fill(1),H=[];for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(P[i]>P[j])b[i]=Math.max(b[i],1+b[j]);else if(!mix)g[i]=Math.max(g[i],1+g[j]);if(mix)for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(P[j]<P[i])g[i]=Math.max(g[i],1+g[j]);for(let i=0;i<n;i++)for(let j=0;j<g[i];j++)H[j]=Math.max(H[j]||0,b[i]);return {H,b,g,N:H.reduce((x,y)=>x+y,0)};}
function extent(n,edges,seq){let P=Array.from({length:n},(_,i)=>new Set(edges(i)));for(let j=1;j<seq.length;j++)P[seq[j]].add(seq[j-1]);let U=new Set,O=[];while(O.length<n){let j=P.findIndex((A,i)=>!U.has(i)&&[...A].every(x=>U.has(x)));if(j<0)return null;O.push(j);U.add(j);}return O;}
let Q={rows:[],counter:{physical:[],abstract:[]}};for(let n=1;n<=6;n++){let P=Array.from({length:n},(_,i)=>i),total=0,possible=0,fail=0;function dfs(k){if(k<n){for(let j=k;j<n;j++){[P[k],P[j]]=[P[j],P[k]];dfs(k+1);[P[k],P[j]]=[P[j],P[k]];}return;}total++;
let R=rk(P,false),D=cells(R.H),I=R.b.map((v,i)=>D.findIndex(([p,q])=>p===v&&q===R.g[i])),J=I.slice().sort((x,y)=>P[I.indexOf(x)]-P[I.indexOf(y)]),H=Object.fromEntries([...new Set(D.map(z=>z[0]))].map(p=>[p,D.filter(z=>z[0]===p).length])),rr=D.map(([p,q])=>H[p]-q+1),
a2=(x,y)=>D[x][0]>=D[y][0]&&rr[x]<=rr[y]&&x!==y,d0=(x,y)=>less(D[x],D[y],1),a0=(x,y)=>less(D[x],D[y],0),d2=(x,y)=>D[x][0]<=D[y][0]&&rr[x]<=rr[y]&&x!==y;
for(let x=0;x<D.length;x++)for(let y=0;y<D.length;y++)if(a0(x,y)&&!a2(x,y)||d2(x,y)&&!d0(x,y))throw Error('suborder');
let ok=I.every((x,i)=>I.slice(i+1).every(y=>!a2(y,x))),A=extent(D.length,i=>D.map((_,j)=>a0(j,i)||a2(j,i)?j:-1).filter(j=>j>=0),I),K=extent(D.length,i=>D.map((_,j)=>d0(j,i)||d2(j,i)?j:-1).filter(j=>j>=0),J);
if(ok!==!!(A&&K))throw Error('criterion');if(!ok){fail++;return;}possible++;let V=A.map(x=>K.indexOf(x)),S=rk(V,false),T=rk(V,true);if(S.N!==D.length||T.N!==D.length||A.some((x,i)=>S.b[i]!==D[x][0]||S.g[i]!==D[x][1]||T.b[i]!==D[x][0]||T.g[i]!==rr[x]))throw Error('both ranks');
}
dfs(0);Q.rows.push({n,total,possible,fail});}
let D=[200,0,100,300],A=[0,201,202,203],C=[-200,-201,-302,-503],vals=D.slice().sort((x,y)=>x-y),oldShape=[2,2,1];for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){let l=j?vals[j-1]:-Infinity,u=j<4?vals[j]:Infinity,ll=i&&i<4?-A[i]-C[i-1]:-Infinity,uu=i&&i<4?-A[i-1]-C[i]:Infinity,d=l===-Infinity?u-1:u===Infinity?l+1:(l+u)/2,P=D.slice();P.splice(i,0,d);let R=rk(P,false),S=rk(P,true),ok=JSON.stringify(R.H)===JSON.stringify(oldShape)&&S.N===5,physical=Math.max(l,ll)<Math.min(u,uu);if(physical)Q.counter.physical.push([i,j,ok]);if(ok)Q.counter.abstract.push([i,j,physical]);}
if(Q.counter.physical.some(x=>x[2])||Q.counter.abstract.length!==2)throw Error('counter');console.log(JSON.stringify(Q,null,2));
