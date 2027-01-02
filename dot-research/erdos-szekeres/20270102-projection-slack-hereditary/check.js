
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


const score=p=>[p[0],p[1]-p[0],-p[1]];
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=planeBoxes(P,O,T);let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}if(slots.length!==cells(B).size)throw Error('V');return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function order(n){let O=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i)],I=Array(3);for(let i=n-1;i>0;i--){let j=rand(i+1);[O[1][i],O[1][j]]=[O[1][j],O[1][i]];}I[0]=O[0];I[1]=Array(n);O[1].forEach((x,i)=>I[1][x]=i);let adj=Array.from({length:n},()=>[]),ind=Array(n).fill(0);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(I[1][x]<I[1][y]){adj[y].push(x);ind[x]++;}let Q=O[0].filter(x=>!ind[x]),R=[];while(Q.length){let k=rand(Q.length),x=Q.splice(k,1)[0];R.push(x);for(let y of adj[x])if(!--ind[y])Q.push(y);}O.push(R);I[2]=Array(n);R.forEach((x,i)=>I[2][x]=i);return {O,I};}

function flow(R,multi){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}let Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),B=[];for(let a of E[0])for(let b of E[1])for(let c of E[2]){let I=[a[0],b[0],c[0]],O=[c[1],a[1],b[1]],l=O.map((x,r)=>Z[x][r]),h=I.map((x,r)=>Z[x][r]);if(!l.every((x,r)=>x<=h[r]))continue;let L=[],H=[];for(let x=0;x<n;x++){if(l.every((v,r)=>v<=Z[x][r]))L.push(x);if(h.every((v,r)=>v>=Z[x][r]))H.push(x);}B.push({l,h,L,H});}
let m=B.length,N=2*n+2*m+2,s=N-2,t=N-1,C=Array.from({length:N},()=>[]);function edge(a,b,v){let e={to:b,v,rev:C[b].length},f={to:a,v:0,rev:C[a].length};C[a].push(e);C[b].push(f);}
for(let x=0;x<n;x++){edge(s,x,1);edge(n+x,t,1);}for(let j=0;j<m;j++){let u=2*n+2*j,v=u+1;edge(u,v,1);for(let x of B[j].L)edge(x,u,n+1);for(let x of B[j].H)edge(v,n+x,n+1);if(multi)for(let k=0;k<m;k++)if(k!==j&&B[k].l.every((z,r)=>z<=B[j].h[r]))edge(v,2*n+2*k,n+1);}
let f=0;while(f<n){let prev=Array(N).fill(null),Q=[s];prev[s]={};for(let i=0;i<Q.length&&!prev[t];i++)for(let e of C[Q[i]])if(e.v&&!prev[e.to]){prev[e.to]={a:Q[i],e};Q.push(e.to);}if(!prev[t])break;for(let x=t;x!==s;){let {a,e}=prev[x];e.v--;C[x][e.rev].v++;x=a;}f++;}return{f,boxes:m,B};}


function a(b,m){if(!b)throw Error(m);}
function arcsO(R){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}return E;}
function count(I,E,X,Y){let n=I[0].length,Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),N=0;for(let a of E[0])for(let b of E[1])for(let c of E[2]){let e=[a,b,c],l=e.map((_,r)=>Z[e[(r+2)%3][1]][r]),h=e.map((v,r)=>Z[v[0]][r]);if(l.every((v,r)=>v<=h[r])&&X.some(x=>l.every((v,r)=>v<=Z[x][r]))&&Y.some(y=>h.every((v,r)=>v>=Z[y][r])))N++;}return N;}
function sub(R,B){let O=R.O.map(A=>A.filter(x=>B.includes(x)).map(x=>B.indexOf(x))),I=O.map(o=>{let p=[];o.forEach((x,i)=>p[x]=i);return p;});return arcsO({O,I}).map(A=>A.map(e=>e.map(x=>B[x])));}


function chain(R,r){let n=R.O[0].length,q=(r+1)%3,I=R.I,O=R.O,E=Array(n).fill(1),pr=Array(n).fill(-1),y=-1;for(let x of O[r]){for(let z of O[r]){if(z===x)break;if(I[q][z]<I[q][x]&&E[z]+1>E[x]){E[x]=E[z]+1;pr[x]=z;}}if(y<0||E[x]>E[y])y=x;}let A=[];for(let z=y;z>=0;z=pr[z])A.push(z);return A.reverse();}
function active(R,E,r,x){let q=(r+1)%3;return E[r].filter(f=>R.I[r][f[0]]>=R.I[r][x]&&R.I[q][f[1]]<=R.I[q][x]);}
function buck(R,E,S,r,g,h){let B=E.slice();B[(r+1)%3]=[g];B[(r+2)%3]=[h];return count(R.I,B,S,S);}
let Q={stocks:0,deletions:0,acyclic:0,cycles:0,cycleSingle:0,cycleMulti:0,dagRoleDrops:0,cycleBucketChecks:0,totalHeightLoss:0,totalJLoss:0,minExtra:1e9,cycleSingleFixture:null,cycleMultiFixture:null};
for(let it=0;it<5000;it++){
 let n=2+rand(11),P=stock(n),R=it&1?order(n):stage(P),E=arcsO(R),I=R.I,S=R.O[0],J=count(I,E,S,S),C=[0,1,2].map(r=>chain(R,r));Q.stocks++;
 for(let x of S){let B=S.filter(y=>y!==x),F=sub(R,B),loss=E.map((A,r)=>A.length-F[r].length),d=loss.reduce((s,v)=>s+v,0),J1=count(I,F,B,B);Q.deletions++;Q.totalHeightLoss+=d;Q.totalJLoss+=J-J1;Q.minExtra=Math.min(Q.minExtra,J-J1-d);a(J-J1>=d,"slack");
  let dep=[[],[],[]],fm=E.map(A=>A.some(e=>e[0]===x&&e[1]===x));a(fm.filter(Boolean).length<=2,"at most2 maximal");for(let r=0;r<3;r++)if(loss[r]){let q=(r+1)%3,t=(r+2)%3;if(C[r][0]===x&&fm[t])dep[r].push(t);if(C[r].at(-1)===x&&fm[q])dep[r].push(q);}
  let remaining=new Set([0,1,2]),order0=[];while(remaining.size){let r=[...remaining].find(r=>![...remaining].some(t=>dep[t].includes(r)));if(r===undefined)break;order0.push(r);remaining.delete(r);}
  let G=E.slice(),prev=J;
  if(!remaining.size){Q.acyclic++;for(let r of order0){if(loss[r]){let q=(r+1)%3,t=(r+2)%3,p=C[r][0],y=C[r].at(-1),g=active(R,G,q,y)[0],h=active(R,G,t,p)[0];a(g&&h,"dag partner");a(buck(R,G,S,r,g,h)===E[r].length,"dag full");}G[r]=F[r];let next=count(I,G,S,S);a(prev-next>=loss[r],"dag loss");prev=next;Q.dagRoleDrops+=loss[r];}}
  else{Q.cycles++;let r=[...remaining].find(r=>C[r][0]===x&&loss[r]&&dep[r].includes((r+2)%3)),t=(r+2)%3,s=(r+1)%3;a(r!==undefined&&C[t].at(-1)===x&&loss[t]===1&&loss[s]===0,"cycle structure");let p=C[t][0],y=C[r].at(-1),H=active(R,E,s,x),h=active(R,E,s,y)[0],ell=E[t].find(e=>e[0]===x&&e[1]===x);a(h&&ell&&H.length>0&&buck(R,E,S,r,h,ell)===E[r].length,"cycle full");
   if(H.length>=2){Q.cycleMulti++;let h2=H.find(e=>e!==h),before=buck(R,E,S,r,h2,ell);G[r]=F[r];a(before-buck(R,G,S,r,h2,ell)===1,"raw boundary");a(buck(R,E,S,r,h,ell)-buck(R,G,S,r,h,ell)>=1,"full boundary");a(J-count(I,G,S,S)>=2,"double loss");Q.cycleBucketChecks+=2;Q.cycleMultiFixture||={P:it&1?null:P.map(x=>x.slice(0,2)),R,x,r,H,loss,J,J1};}
   else{Q.cycleSingle++;a(active(R,E,s,p)[0]===h,"common");G[r]=F[r];a(J-count(I,G,S,S)>=1,"first drop");let g=active(R,G,r,y)[0];a(g,"survivor active");a(buck(R,G,S,t,g,h)===E[t].length,"second full");let old=count(I,G,S,S);G[t]=F[t];a(old-count(I,G,S,S)>=1,"second drop");Q.cycleBucketChecks++;Q.cycleSingleFixture||={P:it&1?null:P.map(x=>x.slice(0,2)),R,x,r,H,loss,J,J1};}
  }
 }
}
console.log(JSON.stringify(Q,null,2));