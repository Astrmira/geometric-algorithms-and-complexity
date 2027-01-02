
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

function certify(P,r,full=true){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I,T}=arcs(P,W),p=(r+2)%3,q=(r+1)%3,G=E[r],lists=P.map((v,x)=>G.map((f,j)=>I[r][f[4]]>=I[r][x]&&I[q][f[4]]<=I[q][x]?j:-1).filter(i=>i>=0)),groups=G.map(()=>[]),A=Array(n).fill(-1),nodes=0,leaves=0,certs=[],valid=0;
 function witness(){for(let j=0;j<G.length;j++){let f=G[j],D=S[f[3]][r],A0=S[f[4]][q],o=groups[j].slice().sort((x,y)=>S[y][p]-S[x][p]),H=new Map;for(let x of o){let C=[x];for(let y of o)if(H.has(y)&&S[y][r]>S[x][r]&&S[y][p]>S[x][p]&&H.get(y).length+1>C.length)C=[x,...H.get(y)];H.set(x,C);let c=Math.max(S[x][p],-S[x][q]-D),d=Math.min(D,-A0-c),eligible=E[p].map((e,i)=>S[e[3]][p]>=c&&S[e[4]][r]<=d?i:-1).filter(i=>i>=0);if(C.length>eligible.length)return {arc:j,chain:C,c,d,eligible};}}return null;}
 function go(x){nodes++;if(x===n){leaves++;let q=witness();if(!q){valid++;if(full)certs.push({assignment:A.slice(),valid:true});}else if(full)certs.push({assignment:A.slice(),...q});return;}
 for(let j of lists[x]){if(groups[j].some(y=>(S[x][r]<S[y][r])===(S[x][q]<S[y][q])))continue;groups[j].push(x);A[x]=j;go(x+1);groups[j].pop();A[x]=-1;}}
 go(0);
 return {r,orders:O,arcRoots:E.map(v=>v.map(e=>[e[3],e[4]])),lists,nodes,leaves,valid,certs};
}
let P=[[22633,20555],[34143,87526],[38161,42834],[57829,37976],[72032,45344],[86102,35668],[29698,11526],[37170,13982],[41507,117030],[74762,46543],[9346,2709],[29949,11248],[8948,2447],[86617,36106],[86731,35455]],Q=P.map(v=>[-v[0],v[1]-v[0]]),W=[0,1,2].map(()=>P.map(()=>1)),{E,O,I,T}=arcs(P,W),B=planeBoxes(P,O,T),N=cells(B).size;
let A=[0,1,2].map(r=>certify(P,r)),C=[0,1,2].map(r=>certify(Q,r));if(A.concat(C).some(v=>v.valid))throw Error("not contra");
let m=P.map((p,x)=>{let R=P.slice(0,x).concat(P.slice(x+1)),F=R.map(v=>[-v[0],v[1]-v[0]]);for(let i=0;i<6;i++){let q=certify(i<3?R:F,i%3,false);if(q.valid)return {removed:x,direction:i,valid:q.valid};}return {removed:x,direction:-1};});if(m.some(v=>v.direction<0))throw Error("not deletion minimal");
console.log(JSON.stringify({P,volume:N,boxCorners:B,forward:A,reversed:C,deletion:m},null,2));