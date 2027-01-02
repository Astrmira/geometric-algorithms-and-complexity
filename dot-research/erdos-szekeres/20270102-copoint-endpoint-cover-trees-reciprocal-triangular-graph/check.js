console.log(JSON.stringify((function(){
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

function between(z,a,b){return z>=Math.min(a,b)&&z<=Math.max(a,b);}
function geometry(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),E=[],Q={pairs:0,double:0,nearest:0,unionChecks:0,disjointEdges:0,singleCrossings:0};let orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
let R=[];for(let r=0;r<3;r++){let u=(r+1)%3;if((S[x][r]-S[y][r])*(S[x][u]-S[y][u])<0)R.push(r);}if(R.length!==2)throw Error("role count");
let inside=(z,r)=>between(z[r],S[x][r],S[y][r])&&between(z[(r+1)%3],S[x][(r+1)%3],S[y][(r+1)%3]);
let cov=R.map(r=>S.every((z,i)=>i===x||i===y||!inside(z,r))),L=S[x].map((v,r)=>Math.min(v,S[y][r])),H=S[x].map((v,r)=>Math.max(v,S[y][r]));
let lower=z=>z.every((v,r)=>v>=L[r]),upper=z=>z.every((v,r)=>v<=H[r]);for(let z of S){if((lower(z)||upper(z))!==R.some(r=>inside(z,r)))throw Error("union triangle equivalence");Q.unionChecks++;}
let both=cov.every(Boolean),tri=S.every((z,i)=>i===x||i===y||!lower(z)&&!upper(z));if(both!==tri)throw Error("cover triangle equivalence");let nearest=(x,y)=>{let sg=S[y].map((v,r)=>Math.sign(v-S[x][r])),odd=sg.findIndex((v,r)=>sg.filter(t=>t===v).length===1),dist=Math.abs(S[y][odd]-S[x][odd]);return S.every((z,i)=>i===x||i===y||!z.every((v,r)=>Math.sign(v-S[x][r])===sg[r])||Math.abs(z[odd]-S[x][odd])>dist);};if(both!==(nearest(x,y)&&nearest(y,x)))throw Error("nearest equivalence");Q.pairs++;Q.nearest+=2;if(both)Q.double++;if(cov.some(Boolean))E.push({x,y,both,cov,R});
}
for(let x=0;x<n;x++)if(E.filter(e=>e.both&&(e.x===x||e.y===x)).length>6)throw Error("double degree");
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let e=E[i],f=E[j],{x,y}=e,{x:u,y:v}=f;if(new Set([x,y,u,v]).size<4)continue;let cross=orient(P[x],P[y],P[u])*orient(P[x],P[y],P[v])<0&&orient(P[u],P[v],P[x])*orient(P[u],P[v],P[y])<0;if(e.both&&f.both){Q.disjointEdges++;if(cross)throw Error("double cover crossing");}if(!e.both&&!f.both&&cross)Q.singleCrossings++;}
return Q;}
function graphRank(es,n){let p=Array.from({length:n},(_,i)=>i),find=x=>p[x]===x?x:p[x]=find(p[x]);let r=0;for(let [a,b] of es){a=find(a);b=find(b);if(a!==b){p[a]=b;r++;}}return r;}
function reps(E,n){if(!E.length)return [];let m=E.length,rank=mask=>graphRank(E.flatMap((e,i)=>mask>>i&1?e:[]),n),full=(1<<m)-1;
for(let j=1;j<full;j++){let k=j.toString(2).replaceAll("0","").length;if(rank(j)!==k)continue;let ii=E.map((_,i)=>i).filter(i=>j>>i&1),jj=E.map((_,i)=>i).filter(i=>!(j>>i&1)),I=ii.map(i=>E[i]),J=jj.map(i=>E[i]),A=reps(I,n);if(!A)throw Error("tight recursive fail");let p=Array.from({length:n},(_,i)=>i),find=x=>p[x]===x?x:p[x]=find(p[x]);for(let [a,b] of A)p[find(a)]=find(b);let B=reps(J.map(e=>e.map(([a,b])=>[find(a),find(b)])),n);if(!B)throw Error("contract fail");let C=B.map(([a,b],i)=>J[i].find(([x,y])=>find(x)===a&&find(y)===b)),Z=Array(m);ii.forEach((i,j)=>Z[i]=A[j]);jj.forEach((i,j)=>Z[i]=C[j]);return Z;}
let e=E[0].find(([a,b])=>a!==b);if(!e)return null;let [a,b]=e,f=x=>x===a?b:x,J=E.slice(1),B=reps(J.map(es=>es.map(([x,y])=>[f(x),f(y)])),n);if(!B)return null;return [e,...B.map(([x,y],i)=>J[i].find(([u,v])=>f(u)===x&&f(v)===y))];
}
function forest(P){let n=P.length,{O,I}=stage(P),r=rand(3),u=(r+1)%3,le=(x,y)=>I[r][x]<=I[r][y]&&I[u][x]>=I[u][y],H=[],star=[],cv=[];for(let j=0;j<n-1;j++){let v=rand(n),a=rand(I[r][v]+1),b=I[u][v]+rand(n-I[u][v]),R=P.map((_,x)=>x).filter(x=>I[r][x]>=a&&I[u][x]<=b&&le(x,v));H.push(R);star.push(R.filter(x=>x!==v).map(x=>[x,v]));let E=[];for(let x of R)for(let y of R)if(x!==y&&le(x,y)&&!P.some((_,z)=>z!==x&&z!==y&&le(x,z)&&le(z,y)))E.push([x,y]);cv.push(E);if(graphRank(E,n)!==R.length-1)throw Error("convex cover connectivity");}
let Q={families:1,hyperchecks:0,qualified:0,forest:0};for(let m=1;m<1<<H.length;m++){let J=H.flatMap((h,j)=>m>>j&1?h:[]),k=m.toString(2).replaceAll("0","").length;Q.hyperchecks++;if(new Set(J).size<k+1)return Q;}
Q.qualified++;for(let E of [star,cv]){for(let m=1;m<1<<E.length;m++){let k=m.toString(2).replaceAll("0","").length;if(graphRank(E.flatMap((e,i)=>m>>i&1?e:[]),n)<k)throw Error("graphic rank theorem");}
let A=reps(E,n);if(!A||A.length!==n-1||graphRank(A,n)!==n-1||A.some((e,i)=>!E[i].some(f=>e.join()===f.join())))throw Error("representative forest");Q.forest++;}
return Q;}
let Q={banks:0,roots:0};for(let t=0;t<2500;t++){let n=2+rand(14),P=stock(n),A=geometry(P);Q.banks++;Q.roots+=n;for(let k in A)Q[k]=(Q[k]||0)+A[k];}for(let t=0;t<3000;t++){let n=2+rand(7),P=stock(n),A=forest(P);for(let k in A)Q[k]=(Q[k]||0)+A[k];}
let P=[[10,9],[-20,-18],[-9,1],[18,-2]],A=geometry(P);if(!A.singleCrossings)throw Error("single crossing");Q.singleCrossingControl=A;return Q;})(),null,2));
