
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
let Q={stocks:0,smallSubsets:0,chainCases:0,loops:0,loopChains:0,components:0,articulations:0,tightHeights:0};
for(let trial=0;trial<400;trial++){let n=2+rand(9),P=stock(n),R=get(P);Q.stocks++;
 for(let mask=1;mask<(1<<n);mask++){let X=R.O[0].filter(x=>(mask>>x)&1),chain=[0,1,2].some(r=>X.every(x=>X.every(y=>x===y||!dom(R.Z,x,y,r)&&!dom(R.Z,y,x,r))));
 if(X.length<=3||chain){if(X.length<=3)Q.smallSubsets++;if(chain)Q.chainCases++;for(let k=0;k<8;k++){let Adj=X.map(x=>R.slots.map((t,i)=>t.every((e,r)=>dom(R.Z,e[2+((k>>r)&1)],x,r))?i:-1).filter(i=>i>=0));if(!match(Adj,R.slots.length))throw Error('terminal Hall');}}
 }
 for(let r=0;r<3;r++){for(let e of R.E[r])if(e[2]===e[3]){Q.loops++;let Y=R.O[r].filter(x=>dom(R.Z,e[2],x,r));let F=[];for(let x of Y){let best=1;for(let y of Y){if(R.I[r][y]>=R.I[r][x])break;if(dom(R.Z,x,y,r))best=Math.max(best,1+F[Y.indexOf(y)]);}F.push(best);}let L=Math.max(...F),K=R.slots.filter(t=>t[r]===e).length;if(K<L)throw Error('loop');Q.loopChains++;}
 let Cs=comps(R,r);if(Cs.length>1){Q.components+=Cs.length;let sum=0;for(let C of Cs){let S=get(C.map(i=>P[i])),K=R.slots.filter(t=>C.includes(t[r][2])).length;if(K<S.slots.length||R.slots.some(t=>C.includes(t[r][2])!==C.includes(t[r][3])))throw Error('component');sum+=S.slots.length;}if(sum>R.slots.length)throw Error('sum');}
 }
 for(let x=0;x<n;x++){let PP=P.filter((_,i)=>i!==x),S=get(PP);for(let r=0;r<3;r++){let Cs=comps(S,r).sort((A,B)=>Math.min(...A.map(x=>S.I[r][x]))-Math.min(...B.map(x=>S.I[r][x])));if(Cs.length<2)continue;Q.articulations++;let C=Cs.map(A=>get(A.map(x=>PP[x])));if(!C.every((A,i)=>A.slots.length===Cs[i].length)||C.reduce((v,A)=>v+A.slots.length,0)!==S.slots.length)continue;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){let q=(r+1)%3,p=(r+2)%3;if(C[i].E[q].length<C[j].E[q].length||C[j].E[p].length<C[i].E[p].length)throw Error('height');Q.tightHeights++;}
 }}
}
console.log(JSON.stringify(Q,null,2));
