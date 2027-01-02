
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


function dpg(P,W,r){let {O,I}=stage(P),p=O[r].map(x=>I[(r+1)%3][x]),v=O[r].map(x=>W[x]),T=table(O,I,r,W);return {p,v,T};}
function pat(k){let n=2*k+2;return Array.from({length:k+1},(_,i)=>n-1-i).concat(Array.from({length:k},(_,i)=>i+1),[0]);}
let Q={doubleGcd:[],exponential:[]};for(let k=2;k<=40;k++){
 let S=[],C=1000*k;for(let j=0;j<=k;j++){let a=10*j,c=j===0?C+100*k:C+k-j;S.push([a,a+c]);}
 for(let i=1;i<=k;i++){let a=10*(k+i+1),c=i;S.push([a,a+c]);}let a=10*(2*k+2),c=-100*k;S.push([a,a+c]);
 let W0=S.map((p,i)=>i<=k?k:1),W1=S.map((p,i)=>i<=k?1:k),A=dpg(S,W0,0),B=dpg(S,W1,1),p=pat(k);
 for(let v of [A,B]){if(v.p.join()!==p.join()||v.v.join()!==Array.from({length:S.length},(_,i)=>i<=k?k:1).join())throw Error("pattern");
  if(v.T[0][S.length-1]!==k)throw Error("max chain");
  for(let i=k+1;i<2*k+1;i++){// singleton-isolation rectangle: choose cutoff rank p[i] and start i excludes earlier, later block of low chain has larger p, so only i and sentinel
  if(v.T[i][p[i]]!==1)throw Error("low singleton tie");}}
 if(W0.some((w,i)=>w*W1[i]!==k))throw Error("gcd");Q.doubleGcd.push({k,n:S.length,gcd:k});
}
for(let m=1;m<=26;m++){let n=2*m+2,p=[n-1],w=[2**m];for(let j=1;j<=m;j++){p.push(2*(m-j)+1,2*(m-j)+2);w.push(2**(m-j),2**(m-j));}p.push(0);w.push(1);let P=p.map((v,i)=>[10*n*i,10*n*i+v]),A=dpg(P,w,0);if(A.p.join()!==p.join()||A.T[0][n-1]!==2**m)throw Error("exp root");
 for(let i=1;i<n-1;i++){let j=p[i];if(A.T[i][j]!==w[i])throw Error("exp tie");}
 Q.exponential.push({m,n,max:2**m});}
console.log(JSON.stringify(Q,null,2));